import{jsx as _jsx}from"react/jsx-runtime";// Smooth-scrolls the current page to the top instead of navigating.
// The node keeps href="/#top" as a no-JS fallback.
export function withScrollToTop(Component){return props=>{const handleClick=event=>{event.preventDefault();window.scrollTo({top:0,behavior:"smooth"});};return /*#__PURE__*/_jsx(Component,{...props,onClick:handleClick});};}
export const __FramerMetadata__ = {"exports":{"withScrollToTop":{"type":"reactHoc","name":"withScrollToTop","annotations":{"framerContractVersion":"1"}},"__FramerMetadata__":{"type":"variable"}}}
//# sourceMappingURL=./WithScrollToTop.map