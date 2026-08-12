import { Application27 } from "./Application27";
import { SegmentReferences4 } from "./SegmentReferences4";

/** FareBasis */
export interface FareBasis7 {
    /** CodesetValueSimpleType|xs:string|minLength,maxLength */
    Code?: string;
    /** Application */
    Application?: Application27;
    /** SegmentReferences[] */
    SegmentReferences?: Array<SegmentReferences4>;
}
