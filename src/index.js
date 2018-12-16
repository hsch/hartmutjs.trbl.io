import React, { Component } from "react";
import ReactDOM from "react-dom";
import { transform } from "@babel/standalone";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";



class Example extends Component {

    render() {
        const { source, component } = this.props;

        return (
            <div>
                <div className={"body"}>
                    {component}
                </div>
                <SyntaxHighlighter language={"javascript"} >{source}</SyntaxHighlighter>
            </div>
        );
    }
}

window.React = React;

const hartmut = require("./hartmut.js");
for (let component in hartmut) {
    window[component] = hartmut[component];
}

const scripts = document.querySelectorAll("script[type='text/jsx']");
console.info("scripts", scripts)
Array.from(scripts).forEach((script) => {

    const source = script.innerText.trim();
    console.debug("Processing source...", { source });
    const lines = source.split("\n");
    const initScript = [];
    const all = [];
    const component = [];
    let indent;
    for (let i = 0; i < lines.length; i++) {
        let line = lines[i];
        if (all.length === 0) {
            if (line.trim() === "") {
                console.debug("Skipped line", { line });
                continue;
            }
        }
        if (!indent) {
            const indentAmount = /^(\s*)/.exec(line)[1].length;
            if (indentAmount > 0) {
                indent = new RegExp("^\\s{" + indentAmount + "}|\\s*$", "g");
                console.debug("Initialized indent", { indent });
            }
        }
        const unindentedLine = indent ? line.replace(indent, "") : line;
        console.debug("Processing line", { indent, line, unindentedLine });
        all.push(unindentedLine);
        if (component.length > 0 || line.match(/^\s*</)) {
            component.push(line);
        }
        else if (!line.match(/^\s*import/)) {
            initScript.push(line);
        }
    }

    const functionCode = "const fn = () => { " + initScript.join("\n") + "\nreturn (" + component.join("\n") + "); }";
    const transformedCode = transform(functionCode, { presets: ["es2015", "react"] }).code;

    // eslint-disable-next-line no-new-func
    const result = new Function(transformedCode + "\nreturn fn()")();

    const div = script.parentNode;
    const example = <Example source={all.join("\n")} component={result} />
    ReactDOM.render(example, div);
});

window.setTimeout(() => document.getElementById("demos").style.display = "block", 1000);
