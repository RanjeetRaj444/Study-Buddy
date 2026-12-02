import React, { useState } from "react";
import {
    Accordion,
    AccordionItem,
    AccordionButton,
    AccordionPanel,
    AccordionIcon,
    Box,
} from '@chakra-ui/react'

export const Faq = () => {

    return (
        <div>
            <Accordion allowToggle>
                <AccordionItem>
                    <h2 style={{padding:"13px 0px"}}>
                        <AccordionButton>
                            <Box fontWeight={"semibold"} fontSize={"22px"} flex='1' textAlign='left'>
                                How are StudyBuddy's textbook solutions written?
                            </Box>
                            <AccordionIcon />
                        </AccordionButton>
                    </h2>
                    <AccordionPanel pb={5} fontSize={"lg"}>
                        Each solution is broken down into clear steps so you can learn the underlying concept before moving to the next question, instead of just copying an answer. This makes it easier to apply the same method on your own exam or homework.
                    </AccordionPanel>
                </AccordionItem>

                <AccordionItem>
                    <h2 style={{padding:"13px 0px"}}>
                        <AccordionButton>
                            <Box fontWeight={"semibold"} fontSize={"22px"} flex='1' textAlign='left'>
                                Is StudyBuddy free to use?
                            </Box>
                            <AccordionIcon />
                        </AccordionButton>
                    </h2>
                    <AccordionPanel pb={5} fontSize={"lg"}>
                        Yes — every textbook solution, flashcard set and practice test on StudyBuddy is completely free. There is no paid tier and no ads blocking your study material.
                    </AccordionPanel>
                </AccordionItem>

                <AccordionItem>
                    <h2 style={{padding:"13px 0px"}}>
                        <AccordionButton>
                            <Box fontWeight={"semibold"} fontSize={"22px"} flex='1' textAlign='left'>
                                Where can I find textbook answers?
                            </Box>
                            <AccordionIcon />
                        </AccordionButton>
                    </h2>
                    <AccordionPanel pb={5} fontSize={"lg"}>
                        You can browse textbook solutions by chapter or simply type in the name of your textbook, ISBN, or your question into the search bar. Instantly view millions of verified solutions from the most popular textbooks..
                    </AccordionPanel>
                </AccordionItem>
            </Accordion>
        </div>
    )
}
