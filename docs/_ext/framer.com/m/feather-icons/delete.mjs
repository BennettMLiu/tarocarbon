let r;
var s = (e) => {
    if (!r) {
        const o = e.forwardRef(({color: l = "currentColor", size: n = 24, ...t}, i) => {
            return e.createElement("svg", {ref: i, xmlns: "http://www.w3.org/2000/svg", width: n, height: n, viewBox: "0 0 24 24", fill: "none", stroke: l, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...t}, e.createElement("path", {d: "M21 4H8l-7 8 7 8h13a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2z"}), e.createElement("line", {x1: "18", y1: "9", x2: "12", y2: "15"}), e.createElement("line", {x1: "12", y1: "9", x2: "18", y2: "15"}));
        });
        o.displayName = "Delete",r = o;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };