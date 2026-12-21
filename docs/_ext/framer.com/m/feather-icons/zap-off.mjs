let n;
var s = (o) => {
    if (!n) {
        const r = o.forwardRef(({color: l = "currentColor", size: i = 24, ...p}, e) => {
            return o.createElement("svg", {ref: e, xmlns: "http://www.w3.org/2000/svg", width: i, height: i, viewBox: "0 0 24 24", fill: "none", stroke: l, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...p}, o.createElement("polyline", {points: "12.41 6.75 13 2 10.57 4.92"}), o.createElement("polyline", {points: "18.57 12.91 21 10 15.66 10"}), o.createElement("polyline", {points: "8 8 3 14 12 14 11 22 16 16"}), o.createElement("line", {x1: "1", y1: "1", x2: "23", y2: "23"}));
        });
        r.displayName = "ZapOff",n = r;
    }
    return n;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, s as default };