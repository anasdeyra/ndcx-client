import { Desc5 } from "./Desc5";

/**
 * DisclosureList
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface DisclosureList {
    /** ID_Type|xs:token */
    DisclosureID?: string;
    /** Desc[] */
    Desc?: Array<Desc5>;
}
