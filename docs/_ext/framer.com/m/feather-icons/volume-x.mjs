let n;
var t = (o) => {
    if (!n) {
        const r = o.forwardRef(({color: i = "currentColor", size: e = 24, ...l}, s) => {
            return o.createElement("svg", {ref: s, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...l}, o.createElement("polygon", {points: "11 5 6 9 2 9 2 15 6 15 11 19 11 5"}), o.createElement("line", {x1: "23", y1: "9", x2: "17", y2: "15"}), o.createElement("line", {x1: "17", y1: "9", x2: "23", y2: "15"}));
        });
        r.displayName = "VolumeX",n = r;
    }
    return n;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, t as default };