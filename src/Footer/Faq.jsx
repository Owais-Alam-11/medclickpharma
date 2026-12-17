import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Link } from "react-router-dom";
function FAQ() {
const [openMenu, setOpenMenu] = useState(null);

  const toggleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? null : menu);
  };

  const faqs = [
    {
      id: "Q1",
      question: "What products does MedClickPharma offer?",
      answer:
        "MedClickPharma is one of the prominent Exporters, Wholesalers, Traders, and Service Providers of medicines of excellent quality.",
    },

    {
      id: "Q2",
      question: "How do I place an order with MedClickPharma?",
      answer:
        "It is quite easy to order from MedClickPharma. Only browse our site to find what you are looking for, count what you like to your shopping cart, and proceed to checkout. You will finally be requested for shipping information and method of payment. After we've completed processing your order you will receive an email detailing your order plus any other applicable shipping information.",
    },

    {
      id: "Q3",
      question: "Is my personal information safe with MedClickPharma?",
      answer:
        "We fully understand how important your security & privacy are. The best encryption methods protect all your personal information when going through the order process. Significantly, we do not sell, lease, or trade your information with any third party. Please refer to our Privacy Policy to know more.",
    },

    {
      id: "Q5",
      question: "What is the delivery time for an order?",
      answer:
        "The expected period for your products to ship depends on your address and the products in your order. Most orders are processed in 24-48 hours and dispatched using the best carriers available. It's always nice to have a tracking number sourced through email to keep an eye on your order while on its way. For more additional details, please check our exact shipping policy.",
    },

    {
      id: "Q6",
      question: "Do you ship internationally?",
      answer:
        "Yes, MedClickPharma ships to many countries globally. Certain exceptions are possible concerning some strict local laws and regulations. If you decide to place a global order, then please contact your local business office in advance to confirm if you are permitted to import the products you want to order.",
    },

    {
      id: "Q7",
      question: "How to track my order?",
      answer:
        "You will be emailed a quest number when your order crafts. With this, you can follow your package via the courier website. Our customer service staff is here to help if there are any type of issues or queries about your shipment.",
    },

    {
      id: "Q8",
      question: "What shipping ways do you offer?",
      answer:
        "We offer various shipping methods to fit your needs, from standard to expedited to express shipping. These are shown during checkout and depend on the available shipping options to your location, coupled with ordered products.",
    },

    {
      id: "Q9",
      question: "What is the return policy at MedClickPharma?",
      answer:
        "We want to ensure that you're fully satisfied with whatever you purchase from MedClickPharma. Should you receive a damaged or incorrect product, do raise the concern within 7 days from the delivery date so the process of return or exchange is initiated. Note: Prescription medicines will not be returned for reasons related to the safety and health of the customer. T&C applies to information in our exchange policy.",
    },

    {
      id: "Q10",
      question: "May I cancel the order or change the order?",
      answer:
        "Always let us know in advance if you want to withdraw or modify any order. We process orders very fast, so in most cases, behind we process an order, it cannot be canceled, refunded, or changed. However, we make all efforts to help our customers regarding such issues.",
    },

    {
      id: "Q11",
      question: "Do you offer any freebies or deals on products?",
      answer:
        "We do give out freebies and show discounts from time to time on select products only. Kindly visit our upgrades page for updates, or sign up for our newsletter to learn more about the latest offers and discounts that can be extended to you.",
    },

    {
      id: "Q12",
      question: "Are your products genuine and secure to use?",
      answer:
        "MedClickPharma sources all its products from renowned and reputed manufacturers. Each product undergoes a strict quality check for safety and effectiveness. Our high standards are maintained only with genuine medications.",
    },

    {
      id: "Q13",
      question: "What forms of payment do you accept?",
      answer:
        "Upon receiving orders, MedClickPharma confirms them through all modes of payment: major credit and debit cards, bank transfers, or other trusted payment gateways. Our payment processes are secured with encryption to assure privileged access to your financial information alone. If you have any kind of inquiries regarding the modes of payments, do contact our customer service support.",
    },

    {
      id: "Q14",
      question: "How do I understand if my payment was successful?",
      answer:
        "After completing a purchase, you will automatically be sent an email to your noted email ID mentioning all the points of the purchase. If you fail to receive this email or have problems while making payment, then please contact our customer service team.",
    },

    {
      id: "Q15",
      question:
        "Are there any additional fees for handling or processing orders?",
      answer:
        "Handling fee Some products/locations and/or some modes of payment may attract a handling fee. Handling fees, if applicable, would be visible at checkout before making payment.",
    },

    {
      id: "Q16",
      question: "Can I modify my billing details after placing an order?",
      answer:
        "Billing data cannot be changed once an order has been set. Please contact customer service ASAP in case of a mistake and for help in updating information.",
    },

    {
      id: "Q17",
      question: "How do I know if a product is right for me?",
      answer:
        "Always read the product report to know that it's the right one for you, and consult your health professional in case of problems. Your health provider will be best positioned to advise you on suitable options if you have special health concerns or conditions.",
    },

    {
      id: "Q18",
      question: "Are there any side effects associated with your products?",
      answer:
        "Every medication can probably cause side effects. This is usually envisaged in the product description or on the package labeling. For exact information on side effects, guide to the package insert, or contact your healthcare provider for additional details.",
    },

    {
      id: "Q19",
      question: "What should I do if I experience a response to a product?",
      answer:
        "If you become sensitive or have any response to any of the products, stop instantly and notify your physician. You can reach our customer service team for further consultation or assistance and to report this incident.",
    },

    {
      id: "Q20",
      question: "Where can I find additional information about your products??",
      answer:
        "You will always find more product information on our website under Product Details, including usage and safety guidelines. But to make things a bit more personalized in terms of queries, do feel free to reach out to our customer service team.",
    },
  ];

  return (
    <div>
     
      

      <Navbar />

{/* Main Section Start */}
      <main className="flex-1 relative z-10">
        <div className=" py-20 px-6">
          <div className="text-center mb-14 opacity-100 transform-none">
            <p className="text-gray-600 font-semibold text-lg">
              Customer Support
            </p>

            <h2 className="text-3xl sm:text-2xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-2">
              Frequently Asked Questions
            </h2>

            <p className="text-gray-600 max-w-2xl mx-auto mt-3">
              Find quick answers about our services, delivery, and products.
            </p>
          </div>

          <div className="max-w-6xl mx-auto space-y-6">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6 cursor-pointer hover:shadow-xl transition opacity-100 transform-none origin-center"
              >
                {/* Question row */}
                <div
                  onClick={() => toggleMenu(faq.id)}
                  className="flex justify-between items-center gap-4 cursor-pointer"
                >
                  <h3 className="text-base sm:text-lg md:text-xl font-semibold text-gray-900">
                    {faq.question}
                  </h3>
                  <button className="cursor-pointer shrink-0">
                    <span
                      className={`inline-block transition-transform ${
                        openMenu === faq.id ? "rotate-180" : ""
                      }`}
                    >
                      <img
                        src="https://cdn-icons-png.flaticon.com/512/54/54785.png"
                        className="h-3.5 w-3.5"
                        alt=""
                      />
                    </span>
                  </button>
                </div>

                {/* Answer */}
                {openMenu === faq.id && (
                  <div className="mt-4 text-gray-600 text-sm sm:text-base md:text-lg">{faq.answer}</div>
                )}
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* --------------------------------------------------------- */}
      <Footer />
    </div>
  );
}

export default FAQ;