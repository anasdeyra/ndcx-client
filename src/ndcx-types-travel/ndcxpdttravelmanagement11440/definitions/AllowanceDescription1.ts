import { ApplicableParty1 } from "./ApplicableParty1";
import { Descriptions2 } from "./Descriptions2";

/**
 * AllowanceDescription
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface AllowanceDescription1 {
    /** ApplicableParty */
    ApplicableParty?: ApplicableParty1;
    /** ProperNameSimpleType|xs:string|maxLength */
    ApplicableBag?: string;
    /** Descriptions */
    Descriptions?: Descriptions2;
}
