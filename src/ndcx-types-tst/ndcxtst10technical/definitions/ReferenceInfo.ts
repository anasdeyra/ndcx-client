import { ReferencingDetail } from "./ReferencingDetail";
import { DummyNet } from "./DummyNet";

/**
 * referenceInfo
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface ReferenceInfo {
    /** referencingDetail[] */
    referencingDetail?: Array<ReferencingDetail>;
    /** Dummy.NET */
    "Dummy.NET"?: DummyNet;
}
