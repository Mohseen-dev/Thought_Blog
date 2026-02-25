import React from "react";
import { Controller } from "react-hook-form";
import { Editor } from "@tinymce/tinymce-react";

const RTE = ({ label, name, control, editorDefaultValue }) => {
  return (
    <div>
        {label && <label>{label}</label>}
      <Controller
        name={name || "content"}
        control={control}
       
        render={({ field: { onChange } }) => (
          <Editor
            apiKey="et7416l4ehx35vcr5qtc6xcvx86oi3ay24jngqf56lno2i8d"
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
                // Try the most popular premium features until Feb 27, 2026:
                "checklist",
                "mediaembed",
                "casechange",
                "formatpainter",
                "pageembed",
                "a11ychecker",
                "tinymcespellchecker",
                "permanentpen",
                "powerpaste",
                "advtable",
                "advcode",
                "advtemplate",
               
                "uploadcare",
                "mentions",
                
                "tableofcontents",
                "footnotes",
                "mergetags",
                "autocorrect",
                "typography",
                "inlinecss",
                "markdown",
                "importword",
                "exportword",
                "exportpdf",
              ],
              toolbar:
                "undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link media table mergetags | addcomment showcomments | spellcheckdialog a11ycheck typography uploadcare | align lineheight | checklist numlist bullist indent outdent | emoticons charmap | removeformat",
              
            }}
            initialValue={editorDefaultValue || "Write Your Thought................"}
            onEditorChange={onChange}
          />
        )}
      ></Controller>
    </div>
  );
};

export default RTE;
