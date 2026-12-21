let o;
var s = (r) => {
    if (!o) {
        const n = r.forwardRef(({color: e = "currentColor", size: i = 24, ...l}, x) => {
            return r.createElement("svg", {ref: x, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: e, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, r.createElement("circle", {cx: "18", cy: "5", r: "3"}), r.createElement("circle", {cx: "6", cy: "12", r: "3"}), r.createElement("circle", {cx: "18", cy: "19", r: "3"}), r.createElement("line", {x1: "8.59", y1: "13.51", x2: "15.42", y2: "17.49"}), r.createElement("line", {x1: "15.41", y1: "6.51", x2: "8.59", y2: "10.49"}));
        });
        n.displayName = "Share2",o = n;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };