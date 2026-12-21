let o;
var l = (r) => {
    if (!o) {
        const t = r.forwardRef(({color: n = "currentColor", size: e = 24, ...i}, h) => {
            return r.createElement("svg", {ref: h, xmlns: "http://www.w3.org/2000/svg", width: e, height: e, viewBox: "0 0 24 24", fill: "none", stroke: n, strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", ...i}, r.createElement("path", {d: "M21 2H3v16h5v4l4-4h5l4-4V2zm-10 9V7m5 4V7"}));
        });
        t.displayName = "Twitch",o = t;
    }
    return o;
};
const __FramerMetadata__ = {exports: {default: {type: "reactComponent", slots: [], annotations: {framerContractVersion: "1"}}, __FramerMetadata__: {type: "variable"}}};
export { __FramerMetadata__, l as default };