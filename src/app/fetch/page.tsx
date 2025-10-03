"use client"

import { useEffect, useState } from "react";

type LetterCount = Record<string, number>;

export default function App() {
  const [strings, setStrings] = useState<string[]>([]);
  const [letterCounts, setLetterCounts] = useState<LetterCount>({});

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch(
        "https://www.random.org/strings/?num=10&len=32&upperalpha=on&unique=off&format=plain"
      );
      const text = await res.text();
    
      const arr = text.trim().split("\n");
      setStrings(arr);

      const counts: LetterCount = {};
      arr.forEach((str) => {
        str.split("").forEach((char) => {
          if (/[A-Z]/.test(char)) {
            counts[char] = (counts[char] || 0) + 1;
          }
        });
      });

      setLetterCounts(counts);
    };

    fetchData();
  }, []);

  return (
    <div style={{ padding: "20px", textAlign: "center" }}>
      <h1 style={{ fontSize: "2rem", fontWeight: "bold" }}>
        Hello Purwadhika Student !
      </h1>

      <table
        style={{
          margin: "20px auto",
          borderCollapse: "collapse",
          minWidth: "200px",
        }}
      >
        <thead>
          <tr>
            <th style={{ border: "1px solid black", padding: "8px" }}>Letter</th>
            <th style={{ border: "1px solid black", padding: "8px" }}>Count</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(letterCounts)
            .sort(([a], [b]) => a.localeCompare(b))
            .map(([letter, count], i) => (
              <tr
                key={letter}
                style={{
                  backgroundColor: i % 2 === 1 ? "#fca5a5" : "white", // baris genap merah
                }}
              >
                <td
                  style={{
                    border: "1px solid black",
                    padding: "8px",
                    fontWeight: "bold",
                  }}
                >
                  {letter}
                </td>
                <td style={{ border: "1px solid black", padding: "8px" }}>
                  {count}
                </td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}