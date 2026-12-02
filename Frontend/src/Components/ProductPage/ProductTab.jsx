import {
  Grid,
  Spinner,
  Tab,
  TabList,
  TabPanel,
  TabPanels,
  Tabs,
  Heading,
  Box,
  Select,
  useColorModeValue,
} from "@chakra-ui/react";
import ProductBox from "./ProductBox";
import { newGetAllBooks } from "../../Redux/Books/action";
import { useEffect, useState, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import api from "../../utils/api";

const ProductTab = () => {
  const dispatch = useDispatch();
  const data = useSelector((store) => store.books.data) || [];
  const isLoading = useSelector((state) => state.books.isLoading);
  const [subjects, setSubjects] = useState([]);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedClass, setSelectedClass] = useState("All");

  const panelBg = useColorModeValue("#f8faff", "var(--color-surface)");
  const cardBg = useColorModeValue("white", "var(--color-bg)");
  const activeTabBg = useColorModeValue("#e6f2ff", "var(--color-primary-light)");
  const activeTabColor = useColorModeValue("#23408e", "var(--color-primary-dark)");

  const handleSubject = useCallback(
    (subject) => {
      setSelectedSubject(subject);
      dispatch(newGetAllBooks(subject.toLowerCase()));
      setSelectedClass("All"); // Reset class filter on subject change
    },
    [dispatch]
  );

  useEffect(() => {
    api
      .get("/books/meta/subjects")
      .then((res) => {
        const list = res.data || [];
        setSubjects(list);
        if (list.length > 0) handleSubject(list[0].subject);
      })
      .catch(() => setSubjects([]));
  }, [handleSubject]);

  const classOptions = ["All", ...(subjects.find((s) => s.subject === selectedSubject)?.classes || [])];

  // Filter data by class
  const filteredData =
    selectedClass === "All"
      ? data
      : data.filter(
          (el) => String(el.class).toLowerCase() === selectedClass.toLowerCase()
        );

  if (subjects.length === 0) {
    return (
      <Box bg={panelBg} borderRadius="2xl" boxShadow="md" p={6} mt={4} textAlign="center">
        <Heading size="md" color="gray.500" mb={2}>
          No subjects available yet 📚
        </Heading>
        <Box fontSize="lg" color="gray.400">
          Ask an admin to add some chapters and questions to get started.
        </Box>
      </Box>
    );
  }

  return (
    <Box
      bg={panelBg}
      borderRadius="2xl"
      boxShadow="md"
      p={{ base: 2, md: 6 }}
      mt={4}
    >
      <Tabs
        mt="10px"
        index={subjects.findIndex((s) => s.subject === selectedSubject)}
        onChange={(idx) => handleSubject(subjects[idx].subject)}
        variant="unstyled"
      >
        <TabList
          className="tabs"
          style={{ overflowX: "auto" }}
          bg={cardBg}
          borderRadius="xl"
          boxShadow="sm"
          p={2}
          mb={4}
        >
          {subjects.map((s) => (
            <Tab
              key={s.subject}
              fontWeight="semibold"
              fontSize={{ base: "sm", md: "md" }}
              color={selectedSubject === s.subject ? activeTabColor : "gray.500"}
              bg={selectedSubject === s.subject ? activeTabBg : "transparent"}
              borderRadius="md"
              mx={1}
              px={4}
              py={2}
              textTransform="capitalize"
              _selected={{
                color: activeTabColor,
                bg: activeTabBg,
                fontWeight: "bold",
                boxShadow: "md",
              }}
              _focus={{ boxShadow: "outline" }}
              transition="all 0.2s"
            >
              {s.subject}
            </Tab>
          ))}
        </TabList>
        <TabPanels mt="10px" pb="30px">
          {subjects.map((s) => (
            <TabPanel key={s.subject} px={0}>
              <Box mb={4} maxW="220px">
                <Select
                  value={selectedClass}
                  onChange={(e) => setSelectedClass(e.target.value)}
                  bg={cardBg}
                  borderRadius="md"
                  boxShadow="sm"
                  fontWeight="semibold"
                >
                  {classOptions.map((cls) => (
                    <option key={cls} value={cls}>
                      {cls === "All" ? "All Classes" : `Class ${cls}`}
                    </option>
                  ))}
                </Select>
              </Box>
              <Box
                bg={cardBg}
                borderRadius="xl"
                boxShadow="sm"
                p={{ base: 2, md: 6 }}
                minH="220px"
                transition="box-shadow 0.2s"
              >
                {!isLoading ? (
                  <Grid
                    templateColumns={{
                      base: "1fr",
                      sm: "1fr",
                      md: "repeat(2, 1fr)",
                      lg: "repeat(3, 1fr)",
                      xl: "repeat(4, 1fr)",
                    }}
                    gap={{ base: "20px", md: "30px", lg: "40px" }}
                  >
                    {Array.isArray(filteredData) && filteredData.length > 0 ? (
                      filteredData.map((el) => (
                        <ProductBox key={el._id} data={el} />
                      ))
                    ) : (
                      <Box
                        gridColumn="1/-1"
                        display="flex"
                        flexDirection="column"
                        alignItems="center"
                        justifyContent="center"
                        minH="180px"
                        w="100%"
                      >
                        <Heading size="md" color="gray.500" mb={2}>
                          Data not found 😥❗
                        </Heading>
                        <Box fontSize="lg" color="gray.400">
                          Try another class or subject tab!
                        </Box>
                      </Box>
                    )}
                  </Grid>
                ) : (
                  <Box
                    display="flex"
                    alignItems="center"
                    justifyContent="center"
                    minH="220px"
                  >
                    <Spinner
                      thickness="4px"
                      speed="0.65s"
                      emptyColor="gray.200"
                      color="blue.500"
                      size="xl"
                    />
                  </Box>
                )}
              </Box>
            </TabPanel>
          ))}
        </TabPanels>
      </Tabs>
    </Box>
  );
};

export default ProductTab;
