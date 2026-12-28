// Each step lists the preferred control and alternatives for this view.
const tracks = {
  "exam": {
    "id": "exam",
    "steps": [
      [
        [
          "pick",
          "[data-w=exChoose]"
        ],
        [
          "read",
          ".exPrompt"
        ]
      ],
      [
        [
          "lineRead",
          "if:.exReadButtons|.exLines, .exPrompt, .exRead"
        ],
        [
          "read",
          ".exPrompt"
        ],
        [
          "read",
          ".exRead"
        ]
      ],
      [
        [
          "measure",
          "#exDial"
        ],
        [
          "derive",
          ".exDerive"
        ],
        [
          "look",
          ".exBoard"
        ]
      ],
      [
        [
          "answer",
          ".exChoices, .exFields"
        ],
        [
          "lastLine",
          "if:.exLines .exLine:last-child[aria-current=step]|[data-w=exLater]"
        ],
        [
          "listen",
          ".exReadButtons"
        ],
        [
          "steps",
          ".exSteps"
        ]
      ],
      [
        [
          "checked",
          ".exReply.ok"
        ],
        [
          "check",
          "[data-w=exCheck]"
        ],
        [
          "whole",
          "[data-w=exWhole]"
        ],
        [
          "solve",
          ".exStepButtons"
        ]
      ],
      [
        [
          "explain",
          "[data-w=exExplain]"
        ],
        [
          "startAnswer",
          "[data-w=exWhole]"
        ],
        [
          "pair",
          "[data-w=exSwap]"
        ],
        [
          "solve",
          ".exStepButtons"
        ]
      ],
      [
        [
          "practice",
          "@w:exPractice"
        ],
        [
          "save",
          "$files"
        ]
      ]
    ],
    "keep": false
  },
  "explore": {
    "id": "explore",
    "steps": [
      [
        [
          "topics",
          "[data-w=mathMenu]"
        ]
      ],
      [
        [
          "change",
          "#mathRange"
        ]
      ],
      [
        [
          "follow",
          "#mathModel"
        ]
      ],
      [
        [
          "predict",
          ".mathOptions"
        ],
        [
          "result",
          ".mathExplain"
        ]
      ],
      [
        [
          "examine",
          "[data-w=mathSteps]"
        ],
        [
          "see",
          "[data-w=mathSee]"
        ]
      ],
      [
        [
          "overlay",
          "[data-w=mathCompare]"
        ]
      ],
      [
        [
          "series",
          "[data-w=mathSet]"
        ],
        [
          "series",
          "@w:mathSeries"
        ],
        [
          "dse",
          "[data-w=mathDse]"
        ]
      ]
    ],
    "keep": false
  },
  "book": {
    "id": "book",
    "steps": [
      [
        [
          "new",
          "#kindBtn"
        ],
        [
          "book",
          "@d:book"
        ]
      ],
      [
        [
          "handle",
          "#edit"
        ],
        [
          "mobile",
          ".mobileNav .segments"
        ]
      ],
      [
        [
          "numeric",
          "#fields .parameter"
        ],
        [
          "numeric",
          "#fields"
        ]
      ],
      [
        [
          "mobile",
          ".mobileNav .segments"
        ],
        [
          "solution",
          "[data-do=explain]"
        ],
        [
          "solution",
          "#solution"
        ]
      ],
      [
        [
          "file",
          "$files"
        ]
      ],
      [
        [
          "model",
          "@w:mathExplore"
        ],
        [
          "modelMenu",
          "$about"
        ]
      ]
    ],
    "keep": false
  }
}
export function chooseTrack() {
  if (document.querySelector("body.examOpen")) return tracks.exam
  if (document.querySelector("body.exploring")) return tracks.explore
  return tracks.book
}
