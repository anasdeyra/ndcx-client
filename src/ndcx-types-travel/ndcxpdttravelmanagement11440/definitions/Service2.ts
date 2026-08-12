import { ServiceAssociations } from "./ServiceAssociations";

/**
 * Service
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OfferPriceRS_v1`
 */
export interface Service2 {
    /** ID_Type|xs:token */
    ServiceID?: string;
    /** ID_Type|xs:token */
    PaxRefID?: Array<string>;
    /** ID_Type|xs:token */
    ServiceRefID?: string;
    /** ServiceAssociations */
    ServiceAssociations?: ServiceAssociations;
}
