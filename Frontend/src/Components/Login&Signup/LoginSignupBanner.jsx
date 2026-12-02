import React from 'react';
import { styled } from 'styled-components';
import { Text } from "@chakra-ui/react";
import { FaLayerGroup, FaGraduationCap, FaBookOpen } from "react-icons/fa";

const LoginSignupBanner = () => {
  return (
    <DIV>
      <FaLayerGroup className="floatIcon icon1" />
      <FaGraduationCap className="floatIcon icon2" />
      <FaBookOpen className="floatIcon icon3" />
      <div className='bannerTextDiv'>
        <Text className="bannerText">
          Take the guesswork out of your coursework. Sign up today.
        </Text>
      </div>
    </DIV>
  )
}

const DIV = styled.div`
  width: 45%;
  min-height: 420px;
  background: linear-gradient(135deg, var(--color-primary, #4263eb), #9775fa);
  position: relative;
  flex-shrink: 0;
  overflow: hidden;

  .floatIcon {
    position: absolute;
    color: rgba(255, 255, 255, 0.18);
  }
  .icon1 {
    font-size: 8rem;
    top: 15%;
    right: 10%;
  }
  .icon2 {
    font-size: 5.5rem;
    bottom: 12%;
    left: 8%;
  }
  .icon3 {
    font-size: 4rem;
    bottom: 35%;
    right: 25%;
  }

  .bannerTextDiv {
    width: 100%;
    height: 100%;
    position: absolute;
    padding: 36px;
  }
  .bannerText {
    width: 80%;
    color: #fff;
    font-size: 1.8rem;
    font-weight: bold;
    text-align: left;
    line-height: 1.3;
    position: relative;
    z-index: 1;
  }

  @media only screen and (max-width: 768px) {
    display: none;
  }
`

export default LoginSignupBanner;