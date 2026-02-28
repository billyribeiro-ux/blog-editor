export interface KeyboardCommand {
    key: string;
    meta?: boolean;
    shift?: boolean;
    alt?: boolean;
    action: string;
}
export declare function matchKeyboardShortcut(e: KeyboardEvent): string | null;
export declare function isTabInCodeBlock(e: KeyboardEvent, node: Node | null): boolean;
export declare function handleTabInCode(e: KeyboardEvent, shadowRoot: ShadowRoot): void;
