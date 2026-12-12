import React from "react";
import WhatsApp from "./whatsApp";
import LanguageChange from "./LanguageChange";
import Container from "../Container";

const StickyComponents = () => {
  return (
    <>
      <Container>
        <div >
          <WhatsApp />
        <LanguageChange />
        </div>
      </Container>
    </>
  );
};

export default StickyComponents;
