window.EmbroComparisonData = {
  "methods": [
    {
      "id": "ours",
      "name": "EmbroMaster",
      "subtitle": ""
    },
    {
      "id": "gpt",
      "name": "GPT-6",
      "subtitle": "+ GPT Image"
    },
    {
      "id": "gemini",
      "name": "Gemini",
      "subtitle": "+ Nano Banana"
    },
    {
      "id": "qwen",
      "name": "Qwen",
      "subtitle": "+ Qwen Image"
    }
  ],
  "cases": [
    {
      "id": "mantis",
      "name": "Flower & mantis",
      "style": "Decorative",
      "budget": 2,
      "input": {
        "src": "assets/comparisons/mantis-input.webp",
        "width": 1024,
        "height": 1024
      },
      "outputs": {
        "ours": {
          "src": "assets/comparisons/mantis-ours.webp",
          "width": 1024,
          "height": 1024
        },
        "gpt": {
          "src": "assets/comparisons/mantis-gpt.webp",
          "width": 1024,
          "height": 1024
        },
        "gemini": {
          "src": "assets/comparisons/mantis-gemini.webp",
          "width": 1024,
          "height": 1024
        },
        "qwen": {
          "src": "assets/comparisons/mantis-qwen.webp",
          "width": 1024,
          "height": 1024
        }
      },
      "regions": [
        {
          "id": "petal",
          "name": "Petal",
          "images": {
            "ours": {
              "src": "assets/comparisons/mantis-ours-petal.webp",
              "width": 135,
              "height": 94
            },
            "gpt": {
              "src": "assets/comparisons/mantis-gpt-petal.webp",
              "width": 132,
              "height": 94
            },
            "gemini": {
              "src": "assets/comparisons/mantis-gemini-petal.webp",
              "width": 130,
              "height": 99
            },
            "qwen": {
              "src": "assets/comparisons/mantis-qwen-petal.webp",
              "width": 184,
              "height": 104
            }
          },
          "stitches": {
            "ours": "Layered",
            "gpt": "Layered",
            "gemini": "Layered",
            "qwen": "Crisscross"
          },
          "marked": {
            "ours": false,
            "gpt": false,
            "gemini": false,
            "qwen": true
          }
        },
        {
          "id": "mantis",
          "name": "Mantis",
          "images": {
            "ours": {
              "src": "assets/comparisons/mantis-ours-mantis.webp",
              "width": 345,
              "height": 195
            },
            "gpt": {
              "src": "assets/comparisons/mantis-gpt-mantis.webp",
              "width": 345,
              "height": 195
            },
            "gemini": {
              "src": "assets/comparisons/mantis-gemini-mantis.webp",
              "width": 345,
              "height": 195
            },
            "qwen": {
              "src": "assets/comparisons/mantis-qwen-mantis.webp",
              "width": 345,
              "height": 195
            }
          },
          "stitches": {
            "ours": "Knot",
            "gpt": "Knot",
            "gemini": "Layered",
            "qwen": "Crisscross"
          },
          "marked": {
            "ours": false,
            "gpt": false,
            "gemini": true,
            "qwen": true
          }
        }
      ],
      "plans": {
        "ours": [
          {
            "stitch": "Knot",
            "regions": "stamens, mantis",
            "marked": false,
            "markedRegions": []
          },
          {
            "stitch": "Layered",
            "regions": "flower, leaves",
            "marked": false,
            "markedRegions": []
          }
        ],
        "gpt": [
          {
            "stitch": "Knot",
            "regions": "stamens, mantis",
            "marked": false,
            "markedRegions": []
          },
          {
            "stitch": "Layered",
            "regions": "flower, leaves",
            "marked": false,
            "markedRegions": []
          }
        ],
        "gemini": [
          {
            "stitch": "Knot",
            "regions": "stamens",
            "marked": false,
            "markedRegions": []
          },
          {
            "stitch": "Layered",
            "regions": "flower, mantis, …",
            "marked": false,
            "markedRegions": [
              "mantis"
            ]
          }
        ],
        "qwen": [
          {
            "stitch": "Knot",
            "regions": "stamens, leaves",
            "marked": false,
            "markedRegions": []
          },
          {
            "stitch": "Crisscross",
            "regions": "mantis, flower",
            "marked": true,
            "markedRegions": []
          }
        ]
      }
    },
    {
      "id": "garden",
      "name": "Scene & bridge",
      "style": "Realistic",
      "budget": 2,
      "input": {
        "src": "assets/comparisons/garden-input.webp",
        "width": 1024,
        "height": 1024
      },
      "outputs": {
        "ours": {
          "src": "assets/comparisons/garden-ours.webp",
          "width": 1024,
          "height": 1024
        },
        "gpt": {
          "src": "assets/comparisons/garden-gpt.webp",
          "width": 1024,
          "height": 1024
        },
        "gemini": {
          "src": "assets/comparisons/garden-gemini.webp",
          "width": 1024,
          "height": 1024
        },
        "qwen": {
          "src": "assets/comparisons/garden-qwen.webp",
          "width": 1024,
          "height": 1024
        }
      },
      "regions": [
        {
          "id": "bush",
          "name": "Bush",
          "images": {
            "ours": {
              "src": "assets/comparisons/garden-ours-bush.webp",
              "width": 345,
              "height": 195
            },
            "gpt": {
              "src": "assets/comparisons/garden-gpt-bush.webp",
              "width": 345,
              "height": 195
            },
            "gemini": {
              "src": "assets/comparisons/garden-gemini-bush.webp",
              "width": 345,
              "height": 195
            },
            "qwen": {
              "src": "assets/comparisons/garden-qwen-bush.webp",
              "width": 345,
              "height": 195
            }
          },
          "stitches": {
            "ours": "Long-short",
            "gpt": "Long-short",
            "gemini": "Long-short",
            "qwen": "Crisscross"
          },
          "marked": {
            "ours": false,
            "gpt": false,
            "gemini": false,
            "qwen": false
          }
        },
        {
          "id": "bridge",
          "name": "Bridge",
          "images": {
            "ours": {
              "src": "assets/comparisons/garden-ours-bridge.webp",
              "width": 131,
              "height": 89
            },
            "gpt": {
              "src": "assets/comparisons/garden-gpt-bridge.webp",
              "width": 129,
              "height": 94
            },
            "gemini": {
              "src": "assets/comparisons/garden-gemini-bridge.webp",
              "width": 130,
              "height": 92
            },
            "qwen": {
              "src": "assets/comparisons/garden-qwen-bridge.webp",
              "width": 127,
              "height": 90
            }
          },
          "stitches": {
            "ours": "Crisscross",
            "gpt": "Layered",
            "gemini": "Long-short",
            "qwen": "Long-short"
          },
          "marked": {
            "ours": false,
            "gpt": true,
            "gemini": false,
            "qwen": false
          }
        }
      ],
      "plans": {
        "ours": [
          {
            "stitch": "Long-short",
            "regions": "bush",
            "marked": false,
            "markedRegions": []
          },
          {
            "stitch": "Crisscross",
            "regions": "bridge, tree, …",
            "marked": false,
            "markedRegions": []
          }
        ],
        "gpt": [
          {
            "stitch": "Layered",
            "regions": "bridge",
            "marked": true,
            "markedRegions": []
          },
          {
            "stitch": "Long-short",
            "regions": "tree, bush, …",
            "marked": false,
            "markedRegions": []
          }
        ],
        "gemini": [
          {
            "stitch": "Chain",
            "regions": "tree",
            "marked": true,
            "markedRegions": []
          },
          {
            "stitch": "Long-short",
            "regions": "bridge, bush, …",
            "marked": false,
            "markedRegions": []
          }
        ],
        "qwen": [
          {
            "stitch": "Long-short",
            "regions": "bridge, tree",
            "marked": false,
            "markedRegions": []
          },
          {
            "stitch": "Crisscross",
            "regions": "bush, water, …",
            "marked": false,
            "markedRegions": []
          }
        ]
      }
    },
    {
      "id": "bees",
      "name": "Bees & blossoms",
      "style": "Realistic",
      "budget": 3,
      "input": {
        "src": "assets/comparisons/bees-input.webp",
        "width": 1024,
        "height": 1024
      },
      "outputs": {
        "ours": {
          "src": "assets/comparisons/bees-ours.webp",
          "width": 1024,
          "height": 1024
        },
        "gpt": {
          "src": "assets/comparisons/bees-gpt.webp",
          "width": 1024,
          "height": 1024
        },
        "gemini": {
          "src": "assets/comparisons/bees-gemini.webp",
          "width": 1024,
          "height": 1024
        },
        "qwen": {
          "src": "assets/comparisons/bees-qwen.webp",
          "width": 1024,
          "height": 1024
        }
      },
      "regions": [
        {
          "id": "petal",
          "name": "Petal",
          "images": {
            "ours": {
              "src": "assets/comparisons/bees-ours-petal.webp",
              "width": 132,
              "height": 92
            },
            "gpt": {
              "src": "assets/comparisons/bees-gpt-petal.webp",
              "width": 129,
              "height": 104
            },
            "gemini": {
              "src": "assets/comparisons/bees-gemini-petal.webp",
              "width": 130,
              "height": 105
            },
            "qwen": {
              "src": "assets/comparisons/bees-qwen-petal.webp",
              "width": 161,
              "height": 91
            }
          },
          "stitches": {
            "ours": "Long-short",
            "gpt": "Chain",
            "gemini": "Long-short",
            "qwen": "Long-short"
          },
          "marked": {
            "ours": false,
            "gpt": true,
            "gemini": false,
            "qwen": false
          }
        },
        {
          "id": "bee",
          "name": "Bee",
          "images": {
            "ours": {
              "src": "assets/comparisons/bees-ours-bee.webp",
              "width": 230,
              "height": 130
            },
            "gpt": {
              "src": "assets/comparisons/bees-gpt-bee.webp",
              "width": 230,
              "height": 130
            },
            "gemini": {
              "src": "assets/comparisons/bees-gemini-bee.webp",
              "width": 230,
              "height": 130
            },
            "qwen": {
              "src": "assets/comparisons/bees-qwen-bee.webp",
              "width": 230,
              "height": 130
            }
          },
          "stitches": {
            "ours": "Crisscross",
            "gpt": "Long-short",
            "gemini": "Chain",
            "qwen": "Crisscross"
          },
          "marked": {
            "ours": false,
            "gpt": false,
            "gemini": true,
            "qwen": false
          }
        }
      ],
      "plans": {
        "ours": [
          {
            "stitch": "Knot",
            "regions": "stamens",
            "marked": false,
            "markedRegions": []
          },
          {
            "stitch": "Long-short",
            "regions": "flower, branch",
            "marked": false,
            "markedRegions": []
          },
          {
            "stitch": "Crisscross",
            "regions": "leaves, bee",
            "marked": false,
            "markedRegions": []
          }
        ],
        "gpt": [
          {
            "stitch": "Knot",
            "regions": "stamens",
            "marked": false,
            "markedRegions": []
          },
          {
            "stitch": "Chain",
            "regions": "flower, branch",
            "marked": true,
            "markedRegions": []
          },
          {
            "stitch": "Long-short",
            "regions": "leaves, bee",
            "marked": false,
            "markedRegions": []
          }
        ],
        "gemini": [
          {
            "stitch": "Knot",
            "regions": "stamens",
            "marked": false,
            "markedRegions": []
          },
          {
            "stitch": "Chain",
            "regions": "bee, branch",
            "marked": true,
            "markedRegions": []
          },
          {
            "stitch": "Long-short",
            "regions": "flower, leaves",
            "marked": false,
            "markedRegions": []
          }
        ],
        "qwen": [
          {
            "stitch": "Knot",
            "regions": "stamens",
            "marked": false,
            "markedRegions": []
          },
          {
            "stitch": "Long-short",
            "regions": "flower, branch",
            "marked": false,
            "markedRegions": []
          },
          {
            "stitch": "Crisscross",
            "regions": "leaves, bee",
            "marked": false,
            "markedRegions": []
          }
        ]
      }
    }
  ]
};
