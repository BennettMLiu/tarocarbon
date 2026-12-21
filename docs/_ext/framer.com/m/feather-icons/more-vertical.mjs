let o;
var c = (r) => {
    if (!o) {
        const e = r.forwardRef(({color: n = "currentColor", size: i = 24, ...l}, t) => {
            return r.createElement("svg", {ref: t, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: n, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, r.createElement("circle", {cx: "12", cy: "12", r: "1"}), r.createElement("circle", {cx: "12", cy: "5", r: "1"}), r.createElement("circle", {cx: "12", cy: "19", r: "1"}));
        });
        e.displayName = "MoreVertical",o = e;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, c as default };