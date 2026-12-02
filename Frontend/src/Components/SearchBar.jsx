import React, { useEffect, useRef, useState } from "react";
import {
  Input,
  InputGroup,
  InputLeftElement,
  Icon,
  Box,
  Text,
  Spinner,
} from "@chakra-ui/react";
import { FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import api from "../utils/api";

const SearchBar = ({ height = "60px" }) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [open, setOpen] = useState(false);
  const debounceRef = useRef(null);
  const navigate = useNavigate();

  const handleSearch = (event) => {
    const value = event.target.value;
    setSearchQuery(value);

    if (debounceRef.current) clearTimeout(debounceRef.current);

    if (!value.trim()) {
      setResults([]);
      setOpen(false);
      return;
    }

    debounceRef.current = setTimeout(() => {
      setIsLoading(true);
      api
        .get(`/books/search/${encodeURIComponent(value.trim())}`)
        .then((res) => {
          setResults(res.data || []);
          setOpen(true);
        })
        .catch(() => {
          setResults([]);
        })
        .finally(() => setIsLoading(false));
    }, 300);
  };

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  const handleSelect = (result) => {
    setOpen(false);
    setSearchQuery("");
    setResults([]);
    navigate(`/books/${result.subject}/${result.bookId}`);
  };

  return (
    <Box position="relative" width="100%">
      <InputGroup h={height}>
        <InputLeftElement pointerEvents="auto" height={"100%"}>
          <Icon as={FaSearch} color="gray.600" />
        </InputLeftElement>
        <Input
          type="text"
          placeholder="Search textbooks, questions"
          value={searchQuery}
          onChange={handleSearch}
          onFocus={() => results.length > 0 && setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 150)}
          borderRadius="10px"
          border={"2px solid gray"}
          height={"100%"}
          _placeholder={{ color: "gray.600", fontWeight: "semibold" }}
        />
      </InputGroup>
      {open && (
        <Box
          position="absolute"
          top="calc(100% + 4px)"
          left={0}
          right={0}
          bg="var(--color-surface, #fff)"
          borderRadius="10px"
          boxShadow="var(--shadow-md, 0 4px 16px rgba(0,0,0,0.15))"
          zIndex={20}
          maxHeight="320px"
          overflowY="auto"
        >
          {isLoading ? (
            <Box p={4} display="flex" justifyContent="center">
              <Spinner size="sm" />
            </Box>
          ) : results.length === 0 ? (
            <Text p={4} color="gray.500" fontSize="sm">
              No results found.
            </Text>
          ) : (
            results.map((result, idx) => (
              <Box
                key={`${result.bookId}-${result.questionId}-${idx}`}
                p={3}
                borderBottom="1px solid var(--color-border, #e6eaf3)"
                cursor="pointer"
                _hover={{ background: "var(--color-primary-light, #f0f3ff)" }}
                onMouseDown={() => handleSelect(result)}
              >
                <Text fontWeight="bold" fontSize="sm" noOfLines={1}>
                  {result.title}
                </Text>
                <Text fontSize="xs" color="gray.600" noOfLines={1}>
                  {result.subject?.charAt(0).toUpperCase() + result.subject?.slice(1)}{" "}
                  · Class {result.class} · {result.type}
                </Text>
                <Text fontSize="xs" color="gray.500" noOfLines={1}>
                  {result.question}
                </Text>
              </Box>
            ))
          )}
        </Box>
      )}
    </Box>
  );
};

export default SearchBar;
