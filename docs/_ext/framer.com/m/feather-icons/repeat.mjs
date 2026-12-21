let n;
var l = (o) => {
    if (!n) {
        const r = o.forwardRef(({color: i = "currentColor", size: e = 24, ...p}, t) => {
            return o.createElement("svg", {ref: t, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: i, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...p}, o.createElement("polyline", {points: "17 1 21 5 17 9"}), o.createElement("path", {d: "M3 11V9a4 4 0 0 1 4-4h14"}), o.createElement("polyline", {points: "7 23 3 19 7 15"}), o.createElement("path", {d: "M21 13v2a4 4 0 0 1-4 4H3"}));
        });
        r.displayName = "Repeat",n = r;
    }
    return n;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, l as default };