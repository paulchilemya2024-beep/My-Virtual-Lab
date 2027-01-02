export const physicsContent = {
  "newton": {
    "notes": {
      "sections": [
        {
          "title": "Acceleration depends on net force",
          "paragraphs": [
            "On a level track, the support balances weight. Right is positive. Two people can push in opposite directions. Subtract the left push from the right push to find the net force."
          ]
        },
        {
          "title": "a = (Fᵣ − Fₗ) / m",
          "paragraphs": [
            "An 8 N push on 2 kg gives 4 m/s². Doubling the mass halves acceleration. Starting from rest, velocity is v = a × t and displacement is x = ½at². This track has no friction."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Inertia",
          "def": "Resistance to a change in velocity."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "A 3 kg cart feels 12 N right and 6 N left. What is its acceleration?",
        "options": [
          {
            "text": "6 m/s² right",
            "correct": false
          },
          {
            "text": "2 m/s² right",
            "correct": true
          },
          {
            "text": "2 m/s² left",
            "correct": false
          },
          {
            "text": "4 m/s² right",
            "correct": false
          }
        ],
        "explanation": "The net force is 6 N right. Divide by 3 kg."
      },
      {
        "type": "tf",
        "prompt": "A moving cart with zero net force must stop.",
        "answer": false,
        "explanation": "Zero net force means constant velocity."
      },
      {
        "type": "short",
        "prompt": "Who feels the reaction to the force of your hand on the cart?",
        "modelAnswer": "The cart pushes your hand with an equal and opposite force. The two forces act on different objects."
      }
    ]
  },
  "force-diagram": {
    "notes": {
      "sections": [
        {
          "title": "Isolate one object",
          "paragraphs": [
            "Draw only the forces on the crate. Weight points down. The floor pushes up with a normal force. A rope pulls at the chosen angle above a frictionless floor."
          ]
        },
        {
          "title": "N = mg − F sin θ",
          "paragraphs": [
            "The vertical forces cancel while the crate remains on the floor. The horizontal component is F cos θ. Divide it by mass to find horizontal acceleration. We use g = 10 m/s² here for easy arithmetic."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Normal force",
          "def": "The contact force perpendicular to a surface."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "A 2 kg crate has weight 20 N. A rope pulls with an upward component of 6 N. What normal force keeps it on the floor?",
        "options": [
          {
            "text": "26 N",
            "correct": false
          },
          {
            "text": "20 N",
            "correct": false
          },
          {
            "text": "14 N",
            "correct": true
          },
          {
            "text": "6 N",
            "correct": false
          }
        ],
        "explanation": "The normal force and the upward pull must add to 20 N."
      },
      {
        "type": "tf",
        "prompt": "Two forces acting on the same crate can be a Newton’s third-law pair.",
        "answer": false,
        "explanation": "The partner force always acts on another object."
      },
      {
        "type": "short",
        "prompt": "What happens to the normal force as a fixed pull rotates upward from horizontal?",
        "modelAnswer": "The upward component increases, so the floor supplies less support."
      }
    ]
  },
  "resistor-network": {
    "notes": {
      "sections": [
        {
          "title": "One path or two?",
          "paragraphs": [
            "Series resistors carry the same current and their resistances add. Parallel branches share the battery voltage. Their currents add at the junction."
          ]
        },
        {
          "title": "I = V / R",
          "paragraphs": [
            "For parallel resistors, equivalent resistance is R₁R₂/(R₁ + R₂). At 6 V two 6 Ω resistors draw 0.5 A in series or 2 A in parallel. The model uses ideal wires and a constant voltage supply."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Equivalent resistance",
          "def": "The single resistance drawing the same total current at the same voltage."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "Two 8 Ω resistors in parallel are connected across 4 V. How much current leaves the supply?",
        "options": [
          {
            "text": "0.25 A",
            "correct": false
          },
          {
            "text": "0.5 A",
            "correct": false
          },
          {
            "text": "1 A",
            "correct": true
          },
          {
            "text": "2 A",
            "correct": false
          }
        ],
        "explanation": "Each branch draws 0.5 A. Together they draw 1 A."
      },
      {
        "type": "tf",
        "prompt": "Series resistors always have equal voltage drops.",
        "answer": false,
        "explanation": "They share a current. Voltage drop depends on resistance."
      },
      {
        "type": "short",
        "prompt": "Why does adding a parallel branch increase the supply current?",
        "modelAnswer": "The new branch has the same voltage and adds another path for current."
      }
    ]
  },
  "collisions": {
    "notes": {
      "sections": [
        {
          "title": "Follow both carts",
          "paragraphs": [
            "Cart A moves right toward stationary B. During impact each cart experiences an equal and opposite impulse. With no external impulse, total momentum is conserved."
          ]
        },
        {
          "title": "p = m₁v₁ + m₂v₂",
          "paragraphs": [
            "Kinetic energy is ½mv² per cart. At 0% restitution the carts stick and some kinetic energy becomes internal energy. At 100% they separate with no loss of kinetic energy."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Restitution",
          "def": "Separation speed divided by approach speed along the track."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "A 2 kg cart moving at 4 m/s sticks to a stationary 2 kg cart. What is their common velocity?",
        "options": [
          {
            "text": "2 m/s",
            "correct": true
          },
          {
            "text": "4 m/s",
            "correct": false
          },
          {
            "text": "8 m/s",
            "correct": false
          },
          {
            "text": "0 m/s",
            "correct": false
          }
        ],
        "explanation": "The initial momentum is 8 kg·m/s and the combined mass is 4 kg."
      },
      {
        "type": "tf",
        "prompt": "Kinetic energy is conserved in every collision.",
        "answer": false,
        "explanation": "Momentum can remain constant even when kinetic energy decreases."
      },
      {
        "type": "short",
        "prompt": "Why can cart A reverse direction after a bounce?",
        "modelAnswer": "A heavier cart B can take more rightward momentum than A initially had. A then has negative momentum."
      }
    ]
  },
  "springs": {
    "notes": {
      "sections": [
        {
          "title": "Why does a spring return?",
          "paragraphs": [
            "A horizontal spring pulls toward equilibrium. Displacement x is measured from equilibrium in metres. A positive extension produces a negative restoring force, F = −kx."
          ]
        },
        {
          "title": "T = 2π√(m / k)",
          "paragraphs": [
            "Release the mass from rest. At the turning points all energy is elastic potential energy, ½kx². At equilibrium it is kinetic energy. This ideal spring has no damping."
          ]
        }
      ],
      "keyTerms": [
        {
          "term": "Stiffness",
          "def": "Force required per metre of displacement in the linear model."
        }
      ]
    },
    "questions": [
      {
        "type": "mc",
        "prompt": "A 30 N/m spring is stretched 0.2 m to the right. What force acts on the mass?",
        "options": [
          {
            "text": "6 N right",
            "correct": false
          },
          {
            "text": "6 N left",
            "correct": true
          },
          {
            "text": "150 N left",
            "correct": false
          },
          {
            "text": "0 N",
            "correct": false
          }
        ],
        "explanation": "Multiply stiffness by displacement and reverse the direction."
      },
      {
        "type": "tf",
        "prompt": "Doubling release amplitude doubles the ideal period.",
        "answer": false,
        "explanation": "Only mass and stiffness set the period of this linear oscillator."
      },
      {
        "type": "short",
        "prompt": "Where is speed greatest and why?",
        "modelAnswer": "At equilibrium elastic potential energy is zero, so kinetic energy is greatest."
      }
    ]
  }
}
