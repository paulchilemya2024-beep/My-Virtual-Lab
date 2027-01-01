export const discoveryContent = {
  "periodic": {
    "notes": {
      "sections": [
        {
          "title": "Atomic number",
          "paragraphs": [
            "The number of protons in a nucleus. It also equals the electron count of a neutral atom."
          ]
        },
        {
          "title": "Reading the table",
          "paragraphs": [
            "Rows are periods. Columns are groups. Sodium and potassium both belong to group 1 and each has one outer electron in a neutral atom. The two detached rows belong to periods 6 and 7."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Atomic number",
          "def": "The number of protons in a nucleus. It also equals the electron count of a neutral atom."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "Which value identifies an element uniquely?",
        "options": [
          {
            "text": "Neutron count",
            "correct": false
          },
          {
            "text": "Proton count",
            "correct": true
          },
          {
            "text": "Charge",
            "correct": false
          },
          {
            "text": "Number of bonds",
            "correct": false
          }
        ],
        "explanation": "Changing proton count changes the element."
      },
      {
        "type": "tf",
        "prompt": "A neutral potassium atom has 19 electrons.",
        "answer": true,
        "explanation": "It has 19 protons, so neutrality requires 19 electrons."
      },
      {
        "type": "short",
        "prompt": "Why compare sodium and potassium?",
        "modelAnswer": "They have similar outer electron arrangements and belong to the same group."
      }
    ]
  },
  "molecules": {
    "notes": {
      "sections": [
        {
          "title": "Bond angle",
          "paragraphs": [
            "The angle between two bonds that meet at the same atom."
          ]
        },
        {
          "title": "Why shapes differ",
          "paragraphs": [
            "Water is bent, with two lone pairs on oxygen. Carbon dioxide has two bonding regions around carbon and is linear. A double bond counts as one region for geometry. Methane is tetrahedral and ammonia is trigonal pyramidal. Rotation can change the projected angle you see on a screen."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Bond angle",
          "def": "The angle between two bonds that meet at the same atom."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "Which molecule is linear?",
        "options": [
          {
            "text": "H₂O",
            "correct": false
          },
          {
            "text": "NH₃",
            "correct": false
          },
          {
            "text": "CO₂",
            "correct": true
          },
          {
            "text": "CH₄",
            "correct": false
          }
        ],
        "explanation": "The two bonding regions around carbon point in opposite directions."
      },
      {
        "type": "tf",
        "prompt": "Rotating an intact molecule changes its actual bond angles.",
        "answer": false,
        "explanation": "Only the viewing angle changes."
      },
      {
        "type": "short",
        "prompt": "Why can a flat drawing of methane be misleading?",
        "modelAnswer": "The four bonds extend toward the corners of a tetrahedron in three dimensions."
      }
    ]
  },
  "balancing": {
    "notes": {
      "sections": [
        {
          "title": "Coefficient",
          "paragraphs": [
            "A multiplier for every atom in the formula that follows it."
          ]
        },
        {
          "title": "Conservation of atoms",
          "paragraphs": [
            "Count each element on both sides. Adjust coefficients until every count agrees, then reduce any common factor. Changing a subscript would change the identity of the substance."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Coefficient",
          "def": "A multiplier for every atom in the formula that follows it."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "How many oxygen atoms are in 3 O₂?",
        "options": [
          {
            "text": "2",
            "correct": false
          },
          {
            "text": "3",
            "correct": false
          },
          {
            "text": "5",
            "correct": false
          },
          {
            "text": "6",
            "correct": true
          }
        ],
        "explanation": "Three pairs contain six oxygen atoms."
      },
      {
        "type": "tf",
        "prompt": "Changing H₂O to H₂O₂ is a valid balancing step.",
        "answer": false,
        "explanation": "The second formula represents a different substance."
      },
      {
        "type": "short",
        "prompt": "What makes a balanced equation simplest?",
        "modelAnswer": "Every atom count matches and the positive whole-number coefficients share no factor greater than one."
      }
    ]
  },
  "gas-laws": {
    "notes": {
      "sections": [
        {
          "title": "Absolute temperature",
          "paragraphs": [
            "Temperature measured from absolute zero in kelvin."
          ]
        },
        {
          "title": "One mole in a cylinder",
          "paragraphs": [
            "For one mole of ideal gas, P = RT / V. Use R = 8.314 L·kPa per mole per kelvin. At fixed temperature, pressure varies inversely with volume. At fixed volume, pressure is proportional to absolute temperature."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Absolute temperature",
          "def": "Temperature measured from absolute zero in kelvin."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "At fixed volume, temperature rises from 200 K to 400 K. What happens to pressure?",
        "options": [
          {
            "text": "It halves",
            "correct": false
          },
          {
            "text": "It doubles",
            "correct": true
          },
          {
            "text": "It stays fixed",
            "correct": false
          },
          {
            "text": "It becomes zero",
            "correct": false
          }
        ],
        "explanation": "The ratio of final to initial absolute temperature is two."
      },
      {
        "type": "tf",
        "prompt": "At constant temperature, doubling volume doubles pressure.",
        "answer": false,
        "explanation": "The same gas in twice the volume has half the pressure."
      },
      {
        "type": "short",
        "prompt": "How can you double volume while holding pressure constant?",
        "modelAnswer": "Double the absolute temperature as well, keeping the amount of ideal gas fixed."
      }
    ]
  },
  "calorimetry": {
    "notes": {
      "sections": [
        {
          "title": "Thermal equilibrium",
          "paragraphs": [
            "The point at which both portions have the same temperature and net heat transfer stops."
          ]
        },
        {
          "title": "An insulated mixture",
          "paragraphs": [
            "Heat transfer is q = mcΔT. Both portions are water with c = 4.184 J/(g·°C). With no heat loss or phase change, the final temperature is the mass-weighted mean. The warmer portion loses exactly the energy the cooler one gains."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Thermal equilibrium",
          "def": "The point at which both portions have the same temperature and net heat transfer stops."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "Equal masses of water at 20 and 60 °C mix in an ideal insulated cup. What is the final temperature?",
        "options": [
          {
            "text": "20 °C",
            "correct": false
          },
          {
            "text": "30 °C",
            "correct": false
          },
          {
            "text": "40 °C",
            "correct": true
          },
          {
            "text": "80 °C",
            "correct": false
          }
        ],
        "explanation": "Equal masses of the same material give the arithmetic mean."
      },
      {
        "type": "tf",
        "prompt": "An insulated mixture can finish above both starting temperatures without another energy source.",
        "answer": false,
        "explanation": "Heat exchange alone brings the mixture to a temperature between the starting values."
      },
      {
        "type": "short",
        "prompt": "Why does a larger warm portion pull the final temperature upward?",
        "modelAnswer": "More warm water releases more heat for each degree it cools."
      }
    ]
  },
  "stoichiometry": {
    "notes": {
      "sections": [
        {
          "title": "Limiting reactant",
          "paragraphs": [
            "The reactant that runs out first and caps the amount of product."
          ]
        },
        {
          "title": "Reading mole ratios",
          "paragraphs": [
            "In the ideal accounting model 2 H₂ + O₂ → 2 H₂O, divide each starting amount by its coefficient. The smaller result is the reaction extent. Multiply it by each coefficient to find the amounts consumed and produced. Equal ratios leave no excess."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Limiting reactant",
          "def": "The reactant that runs out first and caps the amount of product."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "Given 6 mol H₂ and 2 mol O₂, what is the maximum water yield?",
        "options": [
          {
            "text": "2 mol",
            "correct": false
          },
          {
            "text": "3 mol",
            "correct": false
          },
          {
            "text": "4 mol",
            "correct": true
          },
          {
            "text": "6 mol",
            "correct": false
          }
        ],
        "explanation": "Two moles of oxygen can account for four moles of water."
      },
      {
        "type": "tf",
        "prompt": "The reactant with fewer moles is always limiting.",
        "answer": false,
        "explanation": "The comparison must account for coefficients."
      },
      {
        "type": "short",
        "prompt": "What remains after 5 mol H₂ and 2 mol O₂ are accounted for?",
        "modelAnswer": "Four moles of water form and one mole of hydrogen remains."
      }
    ]
  },
  "algebra": {
    "notes": {
      "sections": [
        {
          "title": "Equivalent equations",
          "paragraphs": [
            "Equations with the same solution set."
          ]
        },
        {
          "title": "Preserving equality",
          "paragraphs": [
            "The two sides of an equation have equal value at a solution. Adding or subtracting the same quantity on both sides preserves equality. Dividing both sides by the same nonzero number also preserves it. Try a different value of x and watch the balance tip."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Equivalent equations",
          "def": "Equations with the same solution set."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "What is x if 3x + 2 = 17?",
        "options": [
          {
            "text": "3",
            "correct": false
          },
          {
            "text": "5",
            "correct": true
          },
          {
            "text": "6",
            "correct": false
          },
          {
            "text": "15",
            "correct": false
          }
        ],
        "explanation": "Subtract two from each side and divide by three."
      },
      {
        "type": "tf",
        "prompt": "Dividing both sides by zero is allowed.",
        "answer": false,
        "explanation": "Division by zero is undefined."
      },
      {
        "type": "short",
        "prompt": "How can you verify a proposed solution?",
        "modelAnswer": "Substitute the value into the original equation and check whether both sides agree."
      }
    ]
  },
  "unit-circle": {
    "notes": {
      "sections": [
        {
          "title": "Radian",
          "paragraphs": [
            "An angle subtending an arc equal in length to the radius."
          ]
        },
        {
          "title": "Coordinates on a circle",
          "paragraphs": [
            "On the unit circle the horizontal coordinate is cosine and the vertical coordinate is sine. Positive angles turn counterclockwise from the positive horizontal axis. One complete turn is 360° or 2π radians."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Radian",
          "def": "An angle subtending an arc equal in length to the radius."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "Which coordinate equals sin θ?",
        "options": [
          {
            "text": "Horizontal",
            "correct": false
          },
          {
            "text": "Vertical",
            "correct": true
          },
          {
            "text": "Radius",
            "correct": false
          },
          {
            "text": "Diameter",
            "correct": false
          }
        ],
        "explanation": "Sine measures signed vertical displacement on the unit circle."
      },
      {
        "type": "tf",
        "prompt": "Cosine is negative in the second quadrant.",
        "answer": true,
        "explanation": "Points there lie to the left of the vertical axis."
      },
      {
        "type": "short",
        "prompt": "Why do 30° and 150° have equal sines?",
        "modelAnswer": "They are reflections across the vertical axis and have equal heights."
      }
    ]
  },
  "vectors": {
    "notes": {
      "sections": [
        {
          "title": "Resultant",
          "paragraphs": [
            "The single displacement from the start of the first vector to the end of the last."
          ]
        },
        {
          "title": "Add by components",
          "paragraphs": [
            "Place the tail of B at the head of A. Add horizontal and vertical components separately. The length of the resultant is √(x² + y²). Opposing components cancel."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Resultant",
          "def": "The single displacement from the start of the first vector to the end of the last."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "What is (2, 3) + (−2, 1)?",
        "options": [
          {
            "text": "(4, 4)",
            "correct": false
          },
          {
            "text": "(0, 2)",
            "correct": false
          },
          {
            "text": "(0, 4)",
            "correct": true
          },
          {
            "text": "(2, 1)",
            "correct": false
          }
        ],
        "explanation": "Horizontal components cancel and vertical components add to four."
      },
      {
        "type": "tf",
        "prompt": "A nonzero vector plus its opposite gives the zero vector.",
        "answer": true,
        "explanation": "Each component cancels exactly."
      },
      {
        "type": "short",
        "prompt": "Why can distance travelled exceed displacement length?",
        "modelAnswer": "A path with turns can be longer than the direct line between its endpoints."
      }
    ]
  },
  "probability": {
    "notes": {
      "sections": [
        {
          "title": "Relative frequency",
          "paragraphs": [
            "The observed count of an outcome divided by the sample size."
          ]
        },
        {
          "title": "Random samples",
          "paragraphs": [
            "For n independent tosses with heads probability p, expected heads equals np. The standard deviation of the count is √(np(1 − p)). A larger sample tends to make the observed proportion more stable, but a particular run can still differ from expectation."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Relative frequency",
          "def": "The observed count of an outcome divided by the sample size."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "What is the expected count of heads in 80 tosses with probability 0.25?",
        "options": [
          {
            "text": "10",
            "correct": false
          },
          {
            "text": "20",
            "correct": true
          },
          {
            "text": "40",
            "correct": false
          },
          {
            "text": "60",
            "correct": false
          }
        ],
        "explanation": "Multiply 80 by one quarter."
      },
      {
        "type": "tf",
        "prompt": "A fair coin must show exactly 50 heads in 100 tosses.",
        "answer": false,
        "explanation": "Fifty is an expected count, not a guaranteed observation."
      },
      {
        "type": "short",
        "prompt": "Why do two samples with the same settings differ?",
        "modelAnswer": "Random outcomes vary even when sample size and probability are unchanged."
      }
    ]
  },
  "matrices": {
    "notes": {
      "sections": [
        {
          "title": "Determinant",
          "paragraphs": [
            "The signed area scale of a two-dimensional linear transformation."
          ]
        },
        {
          "title": "Columns become arrows",
          "paragraphs": [
            "For the matrix with rows (a, b) and (c, d), the two unit basis vectors map to (a, c) and (b, d). The determinant is ad − bc. Its absolute value gives the area of the transformed unit square. A negative value reverses orientation."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Determinant",
          "def": "The signed area scale of a two-dimensional linear transformation."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "What is the area scale of a matrix with diagonal entries 2 and 3 and zeros elsewhere?",
        "options": [
          {
            "text": "1",
            "correct": false
          },
          {
            "text": "5",
            "correct": false
          },
          {
            "text": "6",
            "correct": true
          },
          {
            "text": "9",
            "correct": false
          }
        ],
        "explanation": "Multiply the independent horizontal and vertical scales."
      },
      {
        "type": "tf",
        "prompt": "A determinant of zero collapses the square to a line or a point.",
        "answer": true,
        "explanation": "The transformed basis vectors span less than two dimensions."
      },
      {
        "type": "short",
        "prompt": "What does a reflection do to signed area?",
        "modelAnswer": "It reverses the sign while preserving the magnitude of area."
      }
    ]
  },
  "geometry": {
    "notes": {
      "sections": [
        {
          "title": "Perpendicular height",
          "paragraphs": [
            "The shortest distance from the apex to the line containing the base."
          ]
        },
        {
          "title": "Why area is half base times height",
          "paragraphs": [
            "Two congruent copies of a triangle form a parallelogram with the same base and height. Moving the apex parallel to the base changes side lengths but keeps perpendicular height fixed."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Perpendicular height",
          "def": "The shortest distance from the apex to the line containing the base."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "What is the area with base 8 and perpendicular height 5?",
        "options": [
          {
            "text": "13",
            "correct": false
          },
          {
            "text": "20",
            "correct": true
          },
          {
            "text": "40",
            "correct": false
          },
          {
            "text": "80",
            "correct": false
          }
        ],
        "explanation": "Half of 8 × 5 is 20."
      },
      {
        "type": "tf",
        "prompt": "Two triangles can have the same area and different perimeters.",
        "answer": true,
        "explanation": "The same base and height can give different sloping sides."
      },
      {
        "type": "short",
        "prompt": "Why can the height lie outside the triangle?",
        "modelAnswer": "The altitude meets the extended line of the base when the apex lies beyond an endpoint."
      }
    ]
  }
}
