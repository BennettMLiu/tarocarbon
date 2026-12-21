let o;
var t = (r) => {
    if (!o) {
        const i = r.forwardRef(({color: n = "currentColor", size: e = 24, ...l}, s) => {
            return r.createElement("svg", {ref: s, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: n, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, r.createElement("circle", {cx: "5.5", cy: "11.5", r: "4.5"}), r.createElement("circle", {cx: "18.5", cy: "11.5", r: "4.5"}), r.createElement("line", {x1: "5.5", y1: "16", x2: "18.5", y2: "16"}));
        });
        i.displayName = "Voicemail",o = i;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, t as default };