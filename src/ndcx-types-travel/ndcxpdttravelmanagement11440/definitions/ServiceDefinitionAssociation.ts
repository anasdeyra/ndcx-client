import { ServiceBundle } from "./ServiceBundle";

/**
 * ServiceDefinitionAssociation
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRQ_v1`
 */
export interface ServiceDefinitionAssociation {
    /** ID_Type|xsd:token */
    BaggageAllowanceRefID?: string;
    /** ID_Type|xsd:token */
    SeatProfileRefID?: Array<string>;
    /** ServiceBundle */
    ServiceBundle?: ServiceBundle;
}
