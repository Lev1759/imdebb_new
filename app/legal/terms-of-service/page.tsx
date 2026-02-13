export default function TermsOfServicePage() {
  return (
    <article>
      <h1 className="font-headline">Terms of Service</h1>
      <p className="text-sm text-muted-foreground">
        Last updated:{" "}
        {new Date().toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}
      </p>

      <h2>1. Agreement to Terms</h2>
      <p>
        These Terms of Service constitute a legally binding agreement made
        between you, whether personally or on behalf of an entity (“you”) and
        Immdebb Nigeria Limited (“we,” “us” or “our”), concerning your
        access to and use of the Immdebb website as well as any other media
        form, media channel, mobile website or mobile application related,
        linked, or otherwise connected thereto (collectively, the “Site”).
      </p>
      <p>
        You agree that by accessing the Site, you have read, understood, and
        agree to be bound by all of these Terms of Service. If you do not agree
        with all of these Terms of Service, then you are expressly prohibited
        from using the Site and you must discontinue use immediately.
      </p>

      <h2>2. Intellectual Property Rights</h2>
      <p>
        Unless otherwise indicated, the Site is our proprietary property and all
        source code, databases, functionality, software, website designs, audio,
        video, text, photographs, and graphics on the Site (collectively, the
        “Content”) and the trademarks, service marks, and logos contained
        therein (the “Marks”) are owned or controlled by us or licensed to us,
        and are protected by copyright and trademark laws.
      </p>

      <h2>3. User Representations</h2>
      <p>
        By using the Site, you represent and warrant that: (1) all registration
        information you submit will be true, accurate, current, and complete;
        (2) you will maintain the accuracy of such information and promptly
        update such registration information as necessary; (3) you have the
        legal capacity and you agree to comply with these Terms of Service; (4)
        you are not a minor in the jurisdiction in which you reside; (5) you
        will not access the Site through automated or non-human means, whether
        through a bot, script or otherwise.
      </p>

      <h2>4. Products</h2>
      <p>
        We make every effort to display as accurately as possible the colors,
        features, specifications, and details of the products available on the
        Site. However, we do not guarantee that the colors, features,
        specifications, and details of the products will be accurate, complete,
        reliable, current, or free of other errors, and your electronic display
        may not accurately reflect the actual colors and details of the
        products. All products are subject to availability, and we cannot
        guarantee that items will be in stock. We reserve the right to
        discontinue any products at any time for any reason. Prices for all
        products are subject to change.
      </p>

      <h2>5. Governing Law</h2>
      <p>
        These Terms of Service and your use of the Site are governed by and
        construed in accordance with the laws of the Federal Republic of Nigeria
        applicable to agreements made and to be entirely performed within the
        Federal Republic of Nigeria, without regard to its conflict of law
        principles.
      </p>

      <h2>Contact Us</h2>
      <p>
        In order to resolve a complaint regarding the Site or to receive further
        information regarding use of the Site, please contact us at:
      </p>
      <p>
        Immdebb Nigeria Limited
        <br />
        GF 011, AICL Neighborhood Centre, Area 3 Garki, FCT Abuja, Nigeria
        <br />
        info@immdebb.com
      </p>
    </article>
  );
}
