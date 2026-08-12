import { ReferenceDetails } from "./ReferenceDetails";
import { DummyNet2 } from "./DummyNet2";

/**
 * travelSolution
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBQ_24_6_1A`
 */
export interface TravelSolution {
    /** referenceDetails[] */
    referenceDetails?: Array<ReferenceDetails>;
    /** Dummy.NET */
    "Dummy.NET"?: DummyNet2;
}
