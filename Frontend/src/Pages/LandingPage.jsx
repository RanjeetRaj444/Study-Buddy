import React from "react";
// import Footer from "./Footer";
import { Button, Heading, Text } from "@chakra-ui/react";
// import { styled } from "styled-components";
import image1 from "../Assets/landingPageImage2.avif";
import learn from "../Assets/learn.svg";
import smart from "../Assets/Smart Grading.svg";
import test from "../Assets/Test.svg";
import solution from "../Assets/Solutions.svg";
import step from "../Assets/Step by Step.svg";
import Textbook from "../Assets/Textbook Solutions.svg";
import { DIV } from "../style/LandingPages_Style.jsx";
import IlloPanel from "../Components/IlloPanel.jsx";
import {
  FaLayerGroup,
  FaMobileAlt,
  FaGraduationCap,
  FaBookOpen,
  FaChalkboardTeacher,
} from "react-icons/fa";

const TESTIMONIALS = [
  {
    initials: "AS",
    gradient: "linear-gradient(135deg, #4263eb, #748ffc)",
    quote:
      "StudyBuddy has been supporting my success since high school. Flashcards available on the go are single-handedly getting me through university.",
  },
  {
    initials: "MK",
    gradient: "linear-gradient(135deg, #0ca678, #38d9a9)",
    quote:
      "Learn mode is the best thing that's ever come out of StudyBuddy. It shows you terms in a way that makes it easiest to remember.",
  },
  {
    initials: "OP",
    gradient: "linear-gradient(135deg, #e8590c, #ff922b)",
    quote:
      "All our friends use StudyBuddy. It's a fun way to study and we feel more confident preparing for our midterms and finals.",
  },
];

// import LandingPage from './LandingPage';
const LandingPage = () => {
  return (
    <DIV image1={image1}>
      <div className="bodyPart">
        <div className="Top_containertion">
          <div className="topContainer">
            <Heading fontSize={"2rem"} fontWeight={"bold"}>
              The best digital flashcards and study tools
            </Heading>
            <p style={{ fontSize: "1rem" }}>
              Join over 60 million students using StudyBuddy's science-backed
              flashcards, practice tests and expert solutions to improve their
              grades and reach their goals.
            </p>
            <Button className="seccondBtn">Sign up for free</Button>
          </div>
        </div>
        <Heading className="heading">
          90% of students who use StudyBuddy report receiving higher grades
        </Heading>

        <div className="container">
          <div className="container-Left">
            <Heading className="container_Heading">
              Memorize faster for free
            </Heading>
            <p className="container_Desc">
              Research shows that testing yourself with flashcards is more
              effective than rereading your notes. From math to medicine to
              modern languages, StudyBuddy is used by students in over 100
              different subjects.
            </p>
            <Button className="seccondBtn">Get Started</Button>
          </div>
          <div className="container-Right">
            <IlloPanel icon={FaLayerGroup} gradient="linear-gradient(135deg, #4263eb, #748ffc)" />
          </div>
        </div>
        <div className="container">
          <div className="container-Left">
            <IlloPanel icon={FaMobileAlt} gradient="linear-gradient(135deg, #0ca678, #38d9a9)" />
          </div>
          <div className="container-Right">
            <Heading className="container_Heading">
              Yesterday’s commute, today’s study session
            </Heading>
            <p className="container_Desc">
              Study anywhere — even offline — with our iOS and Android apps.
              Your progress syncs across your phone and computer.
            </p>
          </div>
        </div>
        <div className="container">
          <div className="container-Left">
            <div>
              <Heading className="container_Heading">
                Be ready for test day with Learn and Test
              </Heading>
              <p className="container_Desc">
                Go beyond memorization with different question types designed to
                help you really get it.
              </p>
            </div>
            <div>
              <div className="work">
                <img src={learn} alt="" />
                <div>
                  <Heading className="p">Practice with Learn</Heading>
                  <p>
                    Get instant feedback while practicing with multiple choice,
                    true or false, written questions and more.
                  </p>
                </div>
              </div>
              <div className="work">
                <img src={test} alt="" />
                <div>
                  <Heading className="p">Begin a Test</Heading>
                  <p>
                    Get a sense of your study progress by taking a practice test
                    so you can feel prepared for your exam.
                  </p>
                </div>
              </div>
              <div className="work">
                <img src={smart} alt="" />
                <div>
                  <Heading className="p">Get max results</Heading>
                  <p>
                    94% of students who use Learn or Test say that StudyBuddy
                    helps them get better grades.
                  </p>
                </div>
              </div>
            </div>
            <Button className="seccondBtn">Explore Learn and Test</Button>
          </div>
          <div className="container-Right">
            <IlloPanel icon={FaGraduationCap} gradient="linear-gradient(135deg, #7048e8, #9775fa)" />
          </div>
        </div>
        <div className="container">
          <div className="container-Right">
            <IlloPanel icon={FaBookOpen} gradient="linear-gradient(135deg, #e64980, #f06595)" />
          </div>
          <div className="container-Left">
            <div>
              <Heading className="container_Heading">
                Get homework help with expert solutions
              </Heading>
              <p className="container_Desc">
                StudyBuddy expert solutions show you step-by-step approaches to
                solve tough problems. Find millions of solutions in your
                subjects.
              </p>
            </div>
            <div>
              <div className="work">
                <img src={solution} alt="" />
                <div>
                  <Heading className="p">Practice with Learn</Heading>
                  <p className="container_Desc">
                    Get instant feedback while practicing with multiple choice,
                    true or false, written questions and more.
                  </p>
                </div>
              </div>
              <div className="work">
                <img src={step} alt="" />
                <div>
                  <Heading className="p">Begin a Test</Heading>
                  <p className="container_Desc">
                    Get a sense of your study progress by taking a practice test
                    so you can feel prepared for your exam.
                  </p>
                </div>
              </div>
              <div className="work">
                <img src={Textbook} alt="" />
                <div>
                  <Heading className="p">Get max results</Heading>
                  <p className="container_Desc">
                    94% of students who use Learn or Test say that StudyBuddy
                    helps them get better grades.
                  </p>
                </div>
              </div>
            </div>
            <Button className="seccondBtn">Find your answer</Button>
          </div>
        </div>

        <div className="bottomsec">
          <Heading className="secLast">
            What students love about StudyBuddy
          </Heading>
          <div className="studentLove">
            {TESTIMONIALS.map((t) => (
              <div key={t.initials}>
                <div className="avatarCircle" style={{ background: t.gradient }}>
                  {t.initials}
                </div>
                <Text className="container_Desc">“{t.quote}”</Text>
              </div>
            ))}
          </div>
        </div>
        <div className="bottom">
          <div className="containers">
            <div className="container-Left">
              <div>
                <Text fontSize={"22px"} fontWeight={"bold"}>
                  TEACHERS
                </Text>
                <Heading>Empower your students</Heading>
              </div>
              <p className="container_Desc">
                Engage and motivate all students with curriculum-based
                materials, in-class activities and at-home study tools on any
                topic. StudyBuddy is free for both you and your students to sign
                up.
              </p>
              <Button className="seccondBtn">Create a free account</Button>
            </div>
            <div className="container-Right">
              <IlloPanel icon={FaChalkboardTeacher} gradient="linear-gradient(135deg, #e8590c, #ff922b)" />
            </div>
          </div>
        </div>
      </div>
    </DIV>
  );
};

export default LandingPage;
