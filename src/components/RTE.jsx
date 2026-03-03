import React from "react";
import { Controller } from "react-hook-form";
import { Editor } from "@tinymce/tinymce-react";

const RTE = ({ label, name, control, editorDefaultValue, }) => {
  return (
    <div>
      {label && <label className="text-sm font-semibold ">{label}</label>}
      <Controller
        name={name || "content"}
        control={control}
        render={({ field: { onChange } }) => (
          <Editor
            apiKey="74tv5ca8nw6razc0e5flh13vz6ek23r85oxh8tbqjzl9zh1r"
            init={{
              plugins: [
                // Core editing features
                "anchor",
                "autolink",
                "charmap",
                "codesample",
                "link",
                "lists",
                "media",
                "searchreplace",
                "table",
                "visualblocks",
                "wordcount",
                // Your account includes a free trial of TinyMCE premium features
                // Try the most popular premium features until Mar 14, 2026:
                "checklist",
                "mediaembed",
                "casechange",
                "formatpainter",
                "pageembed",
                "a11ychecker",
                "permanentpen",
                "powerpaste",
                "advtable",
                "advcode",
                "advtemplate",
                "uploadcare",
                "mentions",
                "tableofcontents",
                "footnotes",
                "autocorrect",
                "typography",
                "inlinecss",
                "markdown",
                "importword",
                "exportword",
                "exportpdf",
              ],
              toolbar:
                "undo redo | blocks fontfamily fontsize | bold italic underline strikethrough |  spellcheckdialog a11ycheck typography uploadcare | align lineheight | checklist numlist bullist indent outdent |  charmap | removeformat",
              
            }}
            initialValue={
              editorDefaultValue || "Write Your Thought................"
            }
            onEditorChange={onChange}
          />
        )}
      ></Controller>
    </div>
  );
};

export default RTE;
