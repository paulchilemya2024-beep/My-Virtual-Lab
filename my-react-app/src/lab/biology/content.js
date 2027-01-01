export const biologyContent = {
  "microscope": {
    "notes": {
      "sections": [
        {
          "title": "Seeing a smaller area",
          "paragraphs": [
            "Total magnification is eyepiece power multiplied by objective power. This instrument has a 10× eyepiece and a field number of 18 mm. At 4× objective the field spans 18 ÷ 4 = 4.5 mm."
          ]
        },
        {
          "title": "Reading the scale",
          "paragraphs": [
            "A higher objective enlarges the image while narrowing the field. Move the stage to keep a feature in view. Focus changes sharpness. These are drawn teaching slides and the colours are illustrative."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Field of view",
          "def": "The diameter of the circular area visible through the eyepiece."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "What total magnification does the 10× eyepiece give with a 40× objective?",
        "options": [
          {
            "text": "40×",
            "correct": false
          },
          {
            "text": "50×",
            "correct": false
          },
          {
            "text": "400×",
            "correct": true
          },
          {
            "text": "4×",
            "correct": false
          }
        ],
        "explanation": "Multiply the two powers to get 400×."
      },
      {
        "type": "tf",
        "prompt": "Increasing magnification always reveals new details.",
        "answer": false,
        "explanation": "Resolution limits how close two features can be and still appear separate."
      },
      {
        "type": "short",
        "prompt": "Why is a wide field helpful when looking for a cell?",
        "modelAnswer": "A wide field shows more of the slide, making the cell easier to locate and centre."
      }
    ]
  },
  "cell-atlas": {
    "notes": {
      "sections": [
        {
          "title": "Shared structures",
          "paragraphs": [
            "The cell membrane controls exchange with the surroundings. The nucleus holds most genetic information. Mitochondria help release usable energy in both cell types."
          ]
        },
        {
          "title": "What changes in a leaf?",
          "paragraphs": [
            "A green leaf cell contains chloroplasts, a large central vacuole and a rigid cell wall. Many other plant cells have no chloroplasts. Rotate the transparent model to see how structures overlap. Counts and sizes are illustrative."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Organelle",
          "def": "A specialised structure within a cell."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "Which structure helps both cells obtain usable energy from food?",
        "options": [
          {
            "text": "Chloroplast",
            "correct": false
          },
          {
            "text": "Cell wall",
            "correct": false
          },
          {
            "text": "Mitochondrion",
            "correct": true
          },
          {
            "text": "Central vacuole",
            "correct": false
          }
        ],
        "explanation": "Both cells use mitochondria for cellular respiration."
      },
      {
        "type": "tf",
        "prompt": "A plant cell has a membrane inside its cell wall.",
        "answer": true,
        "explanation": "The wall provides support and the membrane regulates exchange."
      },
      {
        "type": "short",
        "prompt": "Why would a root cell have fewer chloroplasts than a green leaf cell?",
        "modelAnswer": "Most roots receive little light and do not carry out much photosynthesis."
      }
    ]
  },
  "photosynthesis": {
    "notes": {
      "sections": [
        {
          "title": "Where plant sugars come from",
          "paragraphs": [
            "Light supplies energy. Carbon dioxide supplies carbon for sugars, and water supplies electrons. Oxygen is released during the light reactions."
          ]
        },
        {
          "title": "Reading a response curve",
          "paragraphs": [
            "This simplified gross rate index multiplies two saturating responses, L/(L + 25) and C/(C + 30), by 100. The axes use arbitrary units. Temperature and respiration are outside this model."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Limiting factor",
          "def": "A resource that constrains the rate of a process."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "Which input provides carbon for sugars?",
        "options": [
          {
            "text": "Carbon dioxide",
            "correct": true
          },
          {
            "text": "Light",
            "correct": false
          },
          {
            "text": "Oxygen",
            "correct": false
          },
          {
            "text": "Water",
            "correct": false
          }
        ],
        "explanation": "Carbon enters through carbon dioxide."
      },
      {
        "type": "tf",
        "prompt": "A plant stops all respiration in sunlight.",
        "answer": false,
        "explanation": "Cells can respire while photosynthesis occurs."
      },
      {
        "type": "short",
        "prompt": "Why might extra light have a smaller effect at high light levels?",
        "modelAnswer": "The light response flattens, and another input such as carbon dioxide can limit the rate."
      }
    ]
  },
  "punnett": {
    "notes": {
      "sections": [
        {
          "title": "Two alleles per flower",
          "paragraphs": [
            "In this fictional flower, A gives violet petals in AA and Aa. Only aa gives cream petals. This is a simple complete dominance model."
          ]
        },
        {
          "title": "Reading the square",
          "paragraphs": [
            "Each parent contributes one allele. The four equally likely boxes combine all possible contributions, including repeats. They describe probabilities for each offspring."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Genotype",
          "def": "The pair of alleles in this example."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "What is the probability of aa in Aa × Aa?",
        "options": [
          {
            "text": "0%",
            "correct": false
          },
          {
            "text": "25%",
            "correct": true
          },
          {
            "text": "50%",
            "correct": false
          },
          {
            "text": "75%",
            "correct": false
          }
        ],
        "explanation": "One of four equally likely boxes contains aa."
      },
      {
        "type": "tf",
        "prompt": "A 25% chance guarantees exactly one cream flower in every group of four.",
        "answer": false,
        "explanation": "Individual outcomes vary. Probability describes long-run patterns."
      },
      {
        "type": "short",
        "prompt": "Why do AA and Aa look the same in this model?",
        "modelAnswer": "One A allele is enough to produce the violet trait under complete dominance."
      }
    ]
  },
  "division": {
    "notes": {
      "sections": [
        {
          "title": "Count chromosomes carefully",
          "paragraphs": [
            "Start with one pair of homologous chromosomes. Each coloured X represents one duplicated chromosome with two sister chromatids. Copying DNA doubles the chromatids while the chromosome count stays the same."
          ]
        },
        {
          "title": "Two paths",
          "paragraphs": [
            "Mitosis separates sisters. Meiosis I separates homologous chromosomes, then meiosis II separates sisters. The diagrams show completed divisions and omit crossing over. Each final meiotic cell has half the starting chromosome count."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Homologous pair",
          "def": "Two corresponding chromosomes, one inherited from each parent."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "Which structures separate in meiosis I?",
        "options": [
          {
            "text": "Sister chromatids",
            "correct": false
          },
          {
            "text": "Homologous chromosomes",
            "correct": true
          },
          {
            "text": "Cell walls",
            "correct": false
          },
          {
            "text": "Nuclei only",
            "correct": false
          }
        ],
        "explanation": "Homologous chromosomes move into different daughter cells in the first division."
      },
      {
        "type": "tf",
        "prompt": "DNA is copied again between meiosis I and II.",
        "answer": false,
        "explanation": "There is one round of copying before the two divisions."
      },
      {
        "type": "short",
        "prompt": "How does a cell after meiosis I differ from a final meiotic cell?",
        "modelAnswer": "It has the same chromosome count but each chromosome still consists of two sister chromatids."
      }
    ]
  },
  "ecosystem": {
    "notes": {
      "sections": [
        {
          "title": "Limits on growth",
          "paragraphs": [
            "When food and space are abundant, a rabbit population can grow quickly. As it approaches carrying capacity, competition slows that growth."
          ]
        },
        {
          "title": "Reading the forecast",
          "paragraphs": [
            "Each season adds 0.4 × rabbits × (1 − rabbits / capacity) and subtracts 0.03 × foxes × rabbits. Fox numbers stay fixed. This classroom model uses expected counts and is not a wildlife forecast."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Carrying capacity",
          "def": "The population the habitat can sustain in this model without predators."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "What happens to growth from crowding alone at carrying capacity?",
        "options": [
          {
            "text": "It doubles",
            "correct": false
          },
          {
            "text": "It is zero",
            "correct": true
          },
          {
            "text": "It is fastest",
            "correct": false
          },
          {
            "text": "It becomes unlimited",
            "correct": false
          }
        ],
        "explanation": "The factor 1 − population / capacity equals zero."
      },
      {
        "type": "tf",
        "prompt": "This model lets the fox population change in response to food.",
        "answer": false,
        "explanation": "Fox numbers are fixed for each run."
      },
      {
        "type": "short",
        "prompt": "Name one real-world effect missing from the model.",
        "modelAnswer": "Seasonal food changes, migration or changing fox numbers could alter the outcome."
      }
    ]
  }
}
