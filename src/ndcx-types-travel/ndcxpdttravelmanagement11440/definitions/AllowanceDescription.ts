import { ApplicableParty } from "./ApplicableParty";
import { Descriptions } from "./Descriptions";

/**
 * AllowanceDescription
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface AllowanceDescription {
    /** ApplicableParty */
    ApplicableParty?: ApplicableParty;
    /** ProperNameSimpleType|xsd:string|maxLength */
    ApplicableBag?: string;
    /** Descriptions */
    Descriptions?: Descriptions;
}
