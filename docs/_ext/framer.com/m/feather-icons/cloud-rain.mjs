let o;
var s = (n) => {
    if (!o) {
        const r = n.forwardRef(({color: l = "currentColor", size: i = 24, ...e}, d) => {
            return n.createElement("svg", {ref: d, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: l, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...e}, n.createElement("line", {x1: "16", y1: "13", x2: "16", y2: "21"}), n.createElement("line", {x1: "8", y1: "13", x2: "8", y2: "21"}), n.createElement("line", {x1: "12", y1: "15", x2: "12", y2: "23"}), n.createElement("path", {d: "M20 16.58A5 5 0 0 0 18 7h-1.26A8 8 0 1 0 4 15.25"}));
        });
        r.displayName = "CloudRain",o = r;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };