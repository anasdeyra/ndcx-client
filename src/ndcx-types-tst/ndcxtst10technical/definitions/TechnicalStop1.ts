import { StopDetails2 } from "./StopDetails2";
import { DummyNet4 } from "./DummyNet4";

/**
 * technicalStop
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface TechnicalStop1 {
    /** stopDetails[] */
    stopDetails?: Array<StopDetails2>;
    /** Dummy.NET */
    "Dummy.NET"?: DummyNet4;
}
