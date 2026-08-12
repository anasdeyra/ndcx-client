import { Application } from "./Application";
import { SegmentReferences } from "./SegmentReferences";

/** FareBasis */
export interface FareBasis1 {
    /** CodesetValueSimpleType|xsd:string|minLength,maxLength */
    Code?: string;
    /** Application */
    Application?: Application;
    /** SegmentReferences[] */
    SegmentReferences?: Array<SegmentReferences>;
}
