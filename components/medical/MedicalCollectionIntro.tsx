// Section: Medical Collection Intro — Medical Collection Page

interface MedicalCollectionIntroProps {}

export default function MedicalCollectionIntro(
  _props: MedicalCollectionIntroProps,
) {
  return (
    <header className="mb-stack-lg text-center">
      <p className="mb-stack-sm font-body text-label-md uppercase text-deep-gold">
        Medical Wig Collection
      </p>
      <h1 className="mb-stack-md font-headline text-headline-lg-mobile text-primary md:text-headline-lg">
        Coming Soon
      </h1>
      <div className="mx-auto flex max-w-2xl flex-col gap-stack-sm text-left font-body text-body-lg leading-relaxed text-on-surface">
        <p>
          Nykia B Luxury Hair is developing a premium collection of handcrafted
          medical wigs for individuals experiencing hair loss due to medical
          conditions or treatments.
        </p>
        <p>
          Our goal is to combine exceptional craftsmanship, comfort, and
          natural-looking beauty while providing compassionate service to every
          customer.
        </p>
      </div>
    </header>
  );
}
