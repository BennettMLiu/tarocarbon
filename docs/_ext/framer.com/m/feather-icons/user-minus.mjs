let n;
var l = (r) => {
    if (!n) {
        const o = r.forwardRef(({color: i = "currentColor", size: e = 24, ...s}, t) => {
            return r.createElement("svg", {ref: t, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...s}, r.createElement("path", {d: "M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"}), r.createElement("circle", {cx: "8.5", cy: "7", r: "4"}), r.createElement("line", {x1: "23", y1: "11", x2: "17", y2: "11"}));
        });
        o.displayName = "UserMinus",n = o;
    }
    return n;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, l as default };