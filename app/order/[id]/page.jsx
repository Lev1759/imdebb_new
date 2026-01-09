"use client";

import React, { useEffect, useState } from "react";
import {
  FaWhatsapp,
  FaFileInvoice,
  FaUser,
  FaCalendarAlt,
  FaShoppingBag,
} from "react-icons/fa";
import { ImArrowRight } from "react-icons/im";

async function getOrder(id) {
  const res = await fetch(`/api/order/${id}`);
  return res.json();
}

const InvoicePage = ({ params }) => {
  const { id } = params;
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        setIsLoading(true);
        const fetchedOrder = await getOrder(id);
        setOrder(fetchedOrder);
      } catch (error) {
        console.error("Error fetching order:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchOrder();
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600 font-medium">
            Loading your invoice...
          </p>
        </div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center">
        <div className="text-center bg-white p-8 rounded-2xl shadow-lg max-w-md">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">⚠️</span>
          </div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            Order Not Found
          </h2>
          <p className="text-gray-600">
            We couldn't find the order you're looking for.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 py-8 px-4">
      {/* Success Message */}
      <div className="max-w-4xl mx-auto mb-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 text-center border-l-4 border-gray-900">
          <div className="flex items-center justify-center mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-3">
              <span className="text-2xl">🎉</span>
            </div>
            <h1 className="text-2xl font-bold text-gray-800">Order Placed!</h1>
          </div>
          <p className="text-gray-600 text-lg">
            Thank you for your order. Find details of your order below.
          </p>
        </div>
      </div>

      {/* Invoice Card */}
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-gray-600 p-6 text-white">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center mb-4 md:mb-0">
              <FaFileInvoice className="text-2xl mr-3" />
              <div>
                <h1 className="text-2xl font-bold">INVOICE</h1>
                <p className="text-blue-100">
                  Order #{parseInt(order._id.replace(/\D/g, "").slice(6, 14))}
                </p>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center justify-end mb-1">
                <FaCalendarAlt className="mr-2" />
                <span className="font-semibold">
                  {order?.createdAt
                    ? new Date(order.createdAt).toLocaleDateString()
                    : ""}
                </span>
              </div>
              <div className="bg-white text-black font-bold px-3 py-1 rounded-full text-sm inline-block">
                Not Paid
              </div>
            </div>
          </div>
        </div>

        {/* Customer & Payment Info */}
        <div className="p-6 border-b border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Customer Info */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <div className="flex items-center mb-3">
                <FaUser className="text-blue-600 mr-2" />
                <h3 className="font-semibold text-gray-800">
                  Customer Information
                </h3>
              </div>
              <p className="font-medium text-gray-900">
                {order?.customer?.fullName}
              </p>
              <p className="text-gray-600 text-sm">{order?.customer?.email}</p>
            </div>

            {/* Payment Details */}
            <div className="bg-gray-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-3">
                Payment Account
              </h3>
              <div className="space-y-1 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Account:</span>
                  <span className="font-medium">101603000</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Name:</span>
                  <span className="font-medium">Babakay Global Services Limited</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Bank:</span>
                  <span className="font-medium">FCMB</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="p-6">
          <div className="flex items-center mb-4">
            <FaShoppingBag className="text-blue-600 mr-2" />
            <h3 className="font-semibold text-gray-800 text-lg">Order Items</h3>
          </div>

          <div className="bg-gray-50 rounded-lg overflow-hidden text-sm">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 bg-gray-200 px-4 py-3 font-semibold text-gray-700">
              <div className="col-span-7">Item</div>
              <div className="col-span-3 text-center">Quantity</div>
              <div className="col-span-2 text-right">Price</div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-gray-200">
              {order.orderItems.map((item, index) => (
                <div
                  key={index}
                  className="grid grid-cols-12 gap-2 lg:gap-4 px-2 lg:px-4 py-4 hover:bg-white transition-colors"
                >
                  <div className="col-span-7">
                    <p className="font-medium text-gray-900 text-sm">{item?.name}</p>
                  </div>
                  <div className="col-span-3 text-center">
                    <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm font-medium">
                      {item?.quantity}
                    </span>
                  </div>
                  <div className="col-span-2 text-right">
                    <span className="font-semibold text-gray-900 text-xs">
                      ₦{item?.price?.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Total */}
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-lg mt-6 border border-blue-100">
            <div className="flex justify-between items-center">
              <span className="text-lg font-semibold text-gray-800">
                Total Amount
              </span>
              <span className="text-lg font-bold text-blue-700">
                ₦{order?.totalPrice?.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Section */}
      <div className="max-w-4xl mx-auto mt-8">
        <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Instruction */}
            <div className="bg-blue-50 p-6 rounded-xl border border-blue-200">
              <div className="flex items-start mb-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <ImArrowRight className="text-blue-600 text-sm" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-800 mb-2">
                    Next Steps
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    Make payment to the account details above and send your
                    payment receipt via WhatsApp for immediate order processing
                    and confirmation.
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/+238037673402"
              className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-6 rounded-xl shadow-lg transition-all duration-300 transform hover:scale-105 flex flex-col items-center justify-center text-center group"
            >
              <div className="flex items-center justify-center mb-3">
                <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mr-3 group-hover:bg-white/30 transition-colors">
                  <FaWhatsapp size={24} />
                </div>
              </div>
              <p className="font-bold text-lg mb-1">Send Receipt on WhatsApp</p>
              <p className="text-green-100 text-sm">Get instant confirmation</p>
            </a>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="max-w-4xl mx-auto mt-6 text-center">
        <p className="text-gray-500 text-sm">
          Need help? Contact our support team • support@babakayglobal.com.ng
        </p>
      </div>
    </div>
  );
};

export default InvoicePage;
