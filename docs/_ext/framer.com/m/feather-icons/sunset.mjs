let o;
var s = (n) => {
    if (!o) {
        const r = n.forwardRef(({color: l = "currentColor", size: i = 24, ...x}, y) => {
            return n.createElement("svg", {ref: y, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: l, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...x}, n.createElement("path", {d: "M17 18a5 5 0 0 0-10 0"}), n.createElement("line", {x1: "12", y1: "9", x2: "12", y2: "2"}), n.createElement("line", {x1: "4.22", y1: "10.22", x2: "5.64", y2: "11.64"}), n.createElement("line", {x1: "1", y1: "18", x2: "3", y2: "18"}), n.createElement("line", {x1: "21", y1: "18", x2: "23", y2: "18"}), n.createElement("line", {x1: "18.36", y1: "11.64", x2: "19.78", y2: "10.22"}), n.createElement("line", {x1: "23", y1: "22", x2: "1", y2: "22"}), n.createElement("polyline", {points: "16 5 12 9 8 5"}));
        });
        r.displayName = "Sunset",o = r;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };