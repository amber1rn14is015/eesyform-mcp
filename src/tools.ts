import type { McpTool } from "./types.js";

export const MCP_TOOLS: McpTool[] = [
  {
    "name": "get_workspace_info",
    "description": "Get details about the active EesyForm workspace (name, slug, billing tier, forms count, total responses, and feature limits).",
    "inputSchema": {
      "type": "object",
      "properties": {}
    },
    "annotations": {
      "title": "Get Workspace Info",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "list_forms",
    "description": "List all forms in the workspace with basic stats (response count, question count, publish status, slug, and URLs).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "status": {
          "type": "string",
          "enum": [
            "all",
            "published",
            "draft"
          ],
          "description": "Filter by form publication status. Defaults to 'all'."
        },
        "search": {
          "type": "string",
          "description": "Optional search query matching form title or slug."
        },
        "limit": {
          "type": "number",
          "description": "Maximum number of forms to return (default: 50, max: 100)."
        },
        "offset": {
          "type": "number",
          "description": "Offset for pagination (default: 0)."
        }
      }
    },
    "annotations": {
      "title": "List Forms",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "get_form",
    "description": "Get full details of a specific form by ID or slug, including all questions, choices, logic rules, settings, theme, and public URLs.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "formId": {
          "type": "string",
          "description": "The unique ID or slug of the form."
        }
      },
      "required": [
        "formId"
      ]
    },
    "annotations": {
      "title": "Get Form",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "create_form",
    "description": "Create a new conversational form in the workspace with optional title, description, questions, theme, and settings.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "title": {
          "type": "string",
          "description": "Title of the new form."
        },
        "description": {
          "type": "string",
          "description": "Optional description or subtitle for the form."
        },
        "slug": {
          "type": "string",
          "description": "Optional custom URL slug. If omitted, will be derived from the title."
        },
        "isPublished": {
          "type": "boolean",
          "description": "Whether to publish the form immediately. Defaults to false (draft)."
        },
        "questions": {
          "type": "array",
          "description": "Optional initial list of questions to include in the form.",
          "items": {
            "type": "object",
            "properties": {
              "type": {
                "type": "string",
                "enum": [
                  "short_text",
                  "long_text",
                  "email",
                  "phone",
                  "number",
                  "website",
                  "date",
                  "yes_no",
                  "multiple_choice",
                  "multiple_select",
                  "dropdown",
                  "picture_choice",
                  "rating",
                  "opinion_scale",
                  "ranking",
                  "file_upload",
                  "legal",
                  "statement",
                  "payment"
                ],
                "description": "The field/question type."
              },
              "title": {
                "type": "string",
                "description": "Question prompt text."
              },
              "description": {
                "type": "string",
                "description": "Optional helper text or instructions."
              },
              "required": {
                "type": "boolean",
                "description": "Whether an answer is required. Defaults to false."
              },
              "settings": {
                "type": "object",
                "description": "Type-specific settings (e.g. choices: [{ label: 'Option 1' }], placeholder, min, max, scaleSize: 5)."
              }
            },
            "required": [
              "type",
              "title"
            ]
          }
        },
        "settings": {
          "type": "object",
          "description": "Form settings (e.g. welcomeScreen, thankYouScreen, closed, passwordProtected, webhookUrl, notifyEmail)."
        },
        "theme": {
          "type": "object",
          "description": "Theme configuration (background color/gradient, questionColor, buttonColor, layout: 'classic' | 'chat')."
        }
      },
      "required": [
        "title"
      ]
    },
    "annotations": {
      "title": "Create Form",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    }
  },
  {
    "name": "update_form",
    "description": "Update a form's title, description, slug, publish status, settings, or theme.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "formId": {
          "type": "string",
          "description": "The form ID or slug to update."
        },
        "title": {
          "type": "string",
          "description": "Updated title."
        },
        "description": {
          "type": "string",
          "description": "Updated description."
        },
        "slug": {
          "type": "string",
          "description": "Updated URL slug."
        },
        "isPublished": {
          "type": "boolean",
          "description": "Publish (true) or unpublish (false) the form."
        },
        "settings": {
          "type": "object",
          "description": "Partial or full form settings to merge."
        },
        "theme": {
          "type": "object",
          "description": "Partial or full theme settings to merge."
        }
      },
      "required": [
        "formId"
      ]
    },
    "annotations": {
      "title": "Update Form",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "publish_form",
    "description": "Quickly toggle the published state of a form. When published, respondents can access it at /r/{slug}.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "formId": {
          "type": "string",
          "description": "The form ID to publish or unpublish."
        },
        "isPublished": {
          "type": "boolean",
          "description": "True to publish, false to unpublish (draft)."
        }
      },
      "required": [
        "formId",
        "isPublished"
      ]
    },
    "annotations": {
      "title": "Publish or Unpublish Form",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "duplicate_form",
    "description": "Duplicate an existing form with all its questions, settings, theme, and logic rules.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "formId": {
          "type": "string",
          "description": "The form ID to duplicate."
        },
        "newTitle": {
          "type": "string",
          "description": "Optional new title for the duplicated form."
        }
      },
      "required": [
        "formId"
      ]
    },
    "annotations": {
      "title": "Duplicate Form",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    }
  },
  {
    "name": "delete_form",
    "description": "Permanently delete a form and all associated questions, logic rules, and responses.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "formId": {
          "type": "string",
          "description": "The form ID to delete."
        }
      },
      "required": [
        "formId"
      ]
    },
    "annotations": {
      "title": "Delete Form",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "add_question",
    "description": "Add a new question/field to an existing form.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "formId": {
          "type": "string",
          "description": "The ID of the form."
        },
        "type": {
          "type": "string",
          "enum": [
            "short_text",
            "long_text",
            "email",
            "phone",
            "number",
            "website",
            "date",
            "yes_no",
            "multiple_choice",
            "multiple_select",
            "dropdown",
            "picture_choice",
            "rating",
            "opinion_scale",
            "ranking",
            "file_upload",
            "legal",
            "statement",
            "payment"
          ],
          "description": "Type of question."
        },
        "title": {
          "type": "string",
          "description": "The question prompt text."
        },
        "description": {
          "type": "string",
          "description": "Optional helper or subtitle text."
        },
        "required": {
          "type": "boolean",
          "description": "Whether this question requires an answer. Defaults to false."
        },
        "settings": {
          "type": "object",
          "description": "Field settings: choices [{ id, label, imageUrl }], placeholder, min, max, scaleSize, etc."
        },
        "orderIndex": {
          "type": "number",
          "description": "Optional position in the question sequence (0-indexed). Defaults to end."
        }
      },
      "required": [
        "formId",
        "type",
        "title"
      ]
    },
    "annotations": {
      "title": "Add Question",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    }
  },
  {
    "name": "update_question",
    "description": "Update an existing question's title, description, required status, settings, or position.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "formId": {
          "type": "string",
          "description": "The ID of the form."
        },
        "questionId": {
          "type": "string",
          "description": "The ID of the question to update."
        },
        "title": {
          "type": "string",
          "description": "Updated prompt text."
        },
        "description": {
          "type": "string",
          "description": "Updated helper text."
        },
        "required": {
          "type": "boolean",
          "description": "Whether an answer is required."
        },
        "settings": {
          "type": "object",
          "description": "Updated field settings (choices, placeholder, limits, etc.)."
        },
        "orderIndex": {
          "type": "number",
          "description": "Updated order index position."
        }
      },
      "required": [
        "formId",
        "questionId"
      ]
    },
    "annotations": {
      "title": "Update Question",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "delete_question",
    "description": "Delete a question from a form.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "formId": {
          "type": "string",
          "description": "The form ID."
        },
        "questionId": {
          "type": "string",
          "description": "The ID of the question to delete."
        }
      },
      "required": [
        "formId",
        "questionId"
      ]
    },
    "annotations": {
      "title": "Delete Question",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "reorder_questions",
    "description": "Reorder questions in a form by providing an array of question IDs in the desired order.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "formId": {
          "type": "string",
          "description": "The form ID."
        },
        "questionIds": {
          "type": "array",
          "items": {
            "type": "string"
          },
          "description": "Ordered list of question IDs."
        }
      },
      "required": [
        "formId",
        "questionIds"
      ]
    },
    "annotations": {
      "title": "Reorder Questions",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "list_logic_rules",
    "description": "List all conditional logic rules (branching jumps, calculations, redirects) for a form.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "formId": {
          "type": "string",
          "description": "The form ID."
        }
      },
      "required": [
        "formId"
      ]
    },
    "annotations": {
      "title": "List Logic Rules",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "set_logic_rules",
    "description": "Set or replace conditional logic rules for a form. Replaces existing rules with the provided list.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "formId": {
          "type": "string",
          "description": "The form ID."
        },
        "rules": {
          "type": "array",
          "description": "Array of logic rules to apply.",
          "items": {
            "type": "object",
            "properties": {
              "questionId": {
                "type": "string",
                "description": "Source question ID the rule reacts to."
              },
              "combinator": {
                "type": "string",
                "enum": [
                  "and",
                  "or"
                ],
                "description": "How to combine multiple conditions (default: 'and')."
              },
              "conditions": {
                "type": "array",
                "description": "Conditions to evaluate against answer values.",
                "items": {
                  "type": "object",
                  "properties": {
                    "operator": {
                      "type": "string",
                      "enum": [
                        "equals",
                        "not_equals",
                        "contains",
                        "not_contains",
                        "starts_with",
                        "ends_with",
                        "greater_than",
                        "less_than",
                        "greater_than_or_equal",
                        "less_than_or_equal",
                        "is_empty",
                        "is_not_empty"
                      ]
                    },
                    "value": {
                      "description": "Value to compare against (string, number, boolean)."
                    }
                  },
                  "required": [
                    "operator"
                  ]
                }
              },
              "action": {
                "type": "string",
                "enum": [
                  "jump",
                  "calculate",
                  "set_variable",
                  "redirect",
                  "submit"
                ],
                "description": "Action to take when conditions match."
              },
              "destinationQuestionId": {
                "type": "string",
                "description": "Target question ID to jump to (or 'end' / 'thank_you')."
              },
              "redirectUrl": {
                "type": "string",
                "description": "URL to redirect the respondent to (for 'redirect' action)."
              },
              "variable": {
                "type": "string",
                "description": "Variable name to mutate (for 'calculate' or 'set_variable')."
              },
              "operation": {
                "type": "string",
                "enum": [
                  "sum",
                  "average",
                  "count",
                  "set"
                ],
                "description": "Operation to perform."
              },
              "value": {
                "type": "number",
                "description": "Numeric value for calculate operation."
              }
            },
            "required": [
              "questionId",
              "conditions",
              "action"
            ]
          }
        }
      },
      "required": [
        "formId",
        "rules"
      ]
    },
    "annotations": {
      "title": "Set Logic Rules",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "list_responses",
    "description": "List submitted responses for a form with filtering by status (completed, in_progress, abandoned) and pagination.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "formId": {
          "type": "string",
          "description": "The form ID."
        },
        "status": {
          "type": "string",
          "enum": [
            "all",
            "completed",
            "in_progress",
            "abandoned"
          ],
          "description": "Filter responses by status. Defaults to 'all'."
        },
        "includeTest": {
          "type": "boolean",
          "description": "Whether to include owner test responses. Defaults to false."
        },
        "limit": {
          "type": "number",
          "description": "Max number of responses to return (default: 50, max: 200)."
        },
        "offset": {
          "type": "number",
          "description": "Offset for pagination."
        }
      },
      "required": [
        "formId"
      ]
    },
    "annotations": {
      "title": "List Responses",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "get_response",
    "description": "Get full details of a single response, including all question prompts and answered values, respondent metadata, AI sentiment, and lead score.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "formId": {
          "type": "string",
          "description": "The form ID."
        },
        "responseId": {
          "type": "string",
          "description": "The response ID."
        }
      },
      "required": [
        "formId",
        "responseId"
      ]
    },
    "annotations": {
      "title": "Get Response",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "delete_response",
    "description": "Delete a single form response.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "formId": {
          "type": "string",
          "description": "The form ID."
        },
        "responseId": {
          "type": "string",
          "description": "The response ID to delete."
        }
      },
      "required": [
        "formId",
        "responseId"
      ]
    },
    "annotations": {
      "title": "Delete Response",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "clear_responses",
    "description": "Delete ALL responses for a form. Requires confirmation.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "formId": {
          "type": "string",
          "description": "The form ID."
        },
        "confirm": {
          "type": "boolean",
          "description": "Must be set to true to confirm deletion."
        }
      },
      "required": [
        "formId",
        "confirm"
      ]
    },
    "annotations": {
      "title": "Clear All Responses",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "export_responses",
    "description": "Export all responses for a form in JSON or CSV format.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "formId": {
          "type": "string",
          "description": "The form ID."
        },
        "format": {
          "type": "string",
          "enum": [
            "json",
            "csv"
          ],
          "description": "Export format (json or csv). Defaults to json."
        }
      },
      "required": [
        "formId"
      ]
    },
    "annotations": {
      "title": "Export Responses",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "get_form_analytics",
    "description": "Get engagement and drop-off analytics for a form (views, starts, completions, completion rate, avg duration, drop-offs per question).",
    "inputSchema": {
      "type": "object",
      "properties": {
        "formId": {
          "type": "string",
          "description": "The form ID."
        }
      },
      "required": [
        "formId"
      ]
    },
    "annotations": {
      "title": "Get Form Analytics",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "generate_test_response",
    "description": "Generate a realistic synthetic test response to verify webhooks, email alerts, or logic jumps without counting against quotas.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "formId": {
          "type": "string",
          "description": "The form ID."
        }
      },
      "required": [
        "formId"
      ]
    },
    "annotations": {
      "title": "Generate Test Response",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    }
  },
  {
    "name": "list_templates",
    "description": "Search and browse EesyForm's gallery of 119 pre-built form templates across 18 categories.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "category": {
          "type": "string",
          "description": "Filter by category (e.g. 'Customer Feedback', 'Lead Generation', 'HR', 'Event Registration', 'Healthcare', 'Education')."
        },
        "search": {
          "type": "string",
          "description": "Search templates by title, description, or keyword."
        },
        "limit": {
          "type": "number",
          "description": "Maximum templates to return (default: 30)."
        }
      }
    },
    "annotations": {
      "title": "List Templates",
      "readOnlyHint": true,
      "destructiveHint": false,
      "idempotentHint": true,
      "openWorldHint": true
    }
  },
  {
    "name": "create_form_from_template",
    "description": "Create a new form draft directly from a pre-built template in the catalog.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "templateId": {
          "type": "string",
          "description": "The template ID (e.g. 'customer-satisfaction', 'lead-generation', 'event-registration')."
        },
        "title": {
          "type": "string",
          "description": "Optional custom title for the new form."
        }
      },
      "required": [
        "templateId"
      ]
    },
    "annotations": {
      "title": "Create Form from Template",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    }
  },
  {
    "name": "submit_form_response",
    "description": "Submit a response to a form programmatically on behalf of a respondent or agent.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "formId": {
          "type": "string",
          "description": "The form ID or slug to submit to."
        },
        "answers": {
          "type": "object",
          "description": "Key-value map where key is questionId or question title/slug, and value is the answer (string, number, boolean, array, or object)."
        },
        "metadata": {
          "type": "object",
          "description": "Optional metadata (UTM tags, hidden variables, referral info)."
        }
      },
      "required": [
        "formId",
        "answers"
      ]
    },
    "annotations": {
      "title": "Submit Form Response",
      "readOnlyHint": false,
      "destructiveHint": false,
      "idempotentHint": false,
      "openWorldHint": true
    }
  }
];
