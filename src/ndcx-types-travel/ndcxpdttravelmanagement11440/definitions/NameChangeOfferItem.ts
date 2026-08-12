import { NameChangeService } from "./NameChangeService";
import { TotalPrice4 } from "./TotalPrice4";
import { PaxNameChange } from "./PaxNameChange";

/**
 * NameChangeOfferItem
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface NameChangeOfferItem {
    /** ID_Type|xs:token */
    OfferItemID?: string;
    /** NameChangeService */
    NameChangeService?: NameChangeService;
    /** IndType|xs:boolean */
    MandatoryInd?: boolean;
    /** IndType|xs:boolean */
    ModificationProhibitedInd?: boolean;
    /** Price */
    Price?: TotalPrice4;
    /** PaxNameChange */
    PaxNameChange?: PaxNameChange;
}
