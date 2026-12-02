import { Box, Heading, Text } from "@chakra-ui/react";
import { Faq } from "../Components/ProductPage/Faq";
import SearchBar from "../Components/SearchBar";
import ProductTab from "../Components/ProductPage/ProductTab";
import IlloPanel from "../Components/IlloPanel";
import { DIV } from "../style/Product_Style";
import {
  FaListOl,
  FaUserCheck,
  FaBook,
  FaMobileAlt,
  FaPencilRuler,
  FaQuoteLeft,
  FaApple,
  FaGooglePlay,
} from "react-icons/fa";

const infoSections = [
  {
    icon: FaListOl,
    gradient: "linear-gradient(135deg, #4263eb, #748ffc)",
    heading: "Step-by-step explanations promote deeper understanding",
    text: `Step-by-step explanations break down complex concepts into smaller, manageable pieces. This approach enables you to grasp each step of the topic thoroughly before moving on to the next, reducing the chances of confusion and promoting deeper understanding. Ultimately, you will gain a comprehensive understanding of the subject matter, leading to improved retention and recall for future exams or homework assignments.`,
    imgLeft: true,
  },
  {
    icon: FaUserCheck,
    gradient: "linear-gradient(135deg, #0ca678, #38d9a9)",
    heading: "Written by experts and verified for accuracy",
    text: `Textbook solutions are written by subject-matter experts and verified for accuracy to provide you with the best quality homework help for challenging problems. To ensure the highest level of accuracy, the verification process involves a multi-step approach that includes multiple rounds of review and feedback before any textbook solution is published.`,
    imgLeft: false,
  },
  {
    icon: FaBook,
    gradient: "linear-gradient(135deg, #e64980, #f06595)",
    heading: "Growing library of solutions and counting",
    text: `Our solution library is carefully crafted by expert educators to provide you with accurate and comprehensive support. As the library keeps growing, you can tackle any academic challenge, whether you're stumped on your biology homework, or need step-by-step guidance for solving a complex calculus problem. From high school to college and beyond, our textbook solutions have you covered throughout your educational journey.`,
    imgLeft: true,
  },
];

const feedbacks = [
  {
    text: "I got a 94 on my bio final thanks to StudyBuddy 💙",
    user: "Student, Class 12",
    initials: "AS",
    gradient: "linear-gradient(135deg, #4263eb, #748ffc)",
  },
  {
    text: "StudyBuddy got me through high school and the first semester of college. Let's continue this trend 💪",
    user: "Student, First-year college",
    initials: "FR",
    gradient: "linear-gradient(135deg, #0ca678, #38d9a9)",
  },
  {
    text: "The only way I pass my classes is because of StudyBuddy",
    user: "Student, Class 11",
    initials: "MK",
    gradient: "linear-gradient(135deg, #e8590c, #ff922b)",
  },
];

const InfoSection = ({ icon, gradient, heading, text, imgLeft }) => (
  <div className="container">
    {imgLeft && (
      <div className="container-Left">
        <IlloPanel icon={icon} gradient={gradient} />
      </div>
    )}
    <div className="container-Right">
      <Heading size="lg">{heading}</Heading>
      <Text fontSize="larger">{text}</Text>
    </div>
    {!imgLeft && (
      <div className="container-Right">
        <IlloPanel icon={icon} gradient={gradient} />
      </div>
    )}
  </div>
);

const ProductPage = () => {
  return (
    <DIV>
      <section className="topSec">
        <div className="topSecUpperBox">
          <div className="topSecHeading">
            <Text fontWeight="bold" fontSize="44px" lineHeight="55px" mb={4}>
              Find free textbook solutions you can trust
            </Text>
            <Text
              display="flex"
              gap="10px"
              alignItems="end"
              fontWeight="semibold"
              fontSize="lg"
            >
              Step-by-step explanations
            </Text>
            <Text
              display="flex"
              gap="10px"
              alignItems="end"
              fontWeight="semibold"
              fontSize="lg"
            >
              Expert-written and verified answers
            </Text>
            <Text
              display="flex"
              gap="10px"
              alignItems="end"
              fontWeight="semibold"
              fontSize="lg"
            >
              Millions of solutions for popular textbooks
            </Text>
          </div>
          <div className="topSecImages">
            <Box>
              <IlloPanel icon={FaPencilRuler} gradient="linear-gradient(135deg, #7048e8, #9775fa)" size={56} />
            </Box>
            <Box>
              <IlloPanel icon={FaBook} gradient="linear-gradient(135deg, #1864ab, #4dabf7)" size={56} />
            </Box>
          </div>
        </div>
        <div className="topSecLowerBox">
          <SearchBar />
        </div>
        <div className="productContainer">
          <Text fontWeight="bold" fontSize="25px">
            Browse by subject
          </Text>
          <ProductTab />
        </div>
      </section>

      {infoSections.map((sec, idx) => (
        <InfoSection key={idx} {...sec} />
      ))}

      <section className="feedbackSec">
        <h2 className="heading">
          <FaQuoteLeft size={28} />
          <span>What students are saying about StudyBuddy</span>
        </h2>
        <div className="innerFeedbackSec">
          {feedbacks.map((fb, idx) => (
            <div className="feedbackBox" key={idx}>
              <p>{fb.text}</p>
              <div className="innerFeedbackBox">
                <div className="avatarCircle" style={{ background: fb.gradient }}>
                  {fb.initials}
                </div>
                <p>{fb.user}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="faqSec">
        <Heading m="25px 0px">FAQs</Heading>
        <Faq />
      </section>

      <section className="container">
        <div className="container-Left">
          <IlloPanel icon={FaMobileAlt} gradient="linear-gradient(135deg, #0ca678, #38d9a9)" />
        </div>
        <div className="container-Right">
          <Heading size="lg">Study on the go</Heading>
          <Text fontSize="larger">
            Study anywhere — even offline — with our iOS and Android apps. Your
            progress syncs across your phone and computer.
          </Text>
          <div className="downloadButton">
            <button>
              <FaApple size={20} />
              <span>App Store</span>
            </button>
            <button>
              <FaGooglePlay size={20} />
              <span>Google Play</span>
            </button>
          </div>
        </div>
      </section>
    </DIV>
  );
};

export default ProductPage;
