let r;
var h = (o) => {
    if (!r) {
        const n = o.forwardRef(({color: e = "currentColor", size: i = 24, ...p}, t) => {
            return o.createElement("svg", {ref: t, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...p}, o.createElement("path", {d: "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"}), o.createElement("line", {x1: "3", y1: "6", x2: "21", y2: "6"}), o.createElement("path", {d: "M16 10a4 4 0 0 1-8 0"}));
        });
        n.displayName = "ShoppingBag",r = n;
    }
    return r;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, h as default };