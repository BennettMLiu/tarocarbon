let o;
var l = (r) => {
    if (!o) {
        const e = r.forwardRef(({color: i = "currentColor", size: t = 24, ...h}, n) => {
            return r.createElement("svg", {ref: n, xmlns: "http://www.w3.org/2000/svg", width: t, height: t, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...h}, r.createElement("rect", {x: "3", y: "3", width: "18", height: "18", rx: "2", ry: "2"}), r.createElement("rect", {x: "7", y: "7", width: "3", height: "9"}), r.createElement("rect", {x: "14", y: "7", width: "3", height: "5"}));
        });
        e.displayName = "Trello",o = e;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, l as default };