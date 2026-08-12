import { ReferenceDetails1 } from "./ReferenceDetails1";
import { DummyNet6 } from "./DummyNet6";

/**
 * ref
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface Ref {
    /** referenceDetails[] */
    referenceDetails?: Array<ReferenceDetails1>;
    /** Dummy.NET */
    "Dummy.NET"?: DummyNet6;
}
