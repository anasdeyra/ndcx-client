import { ItemNumberId1 } from "./ItemNumberId1";
import { CodeShareDetails } from "./CodeShareDetails";
import { PriceTicketing } from "./PriceTicketing";

/**
 * itemNumber
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/FMPTBR_24_6_1A`
 */
export interface ItemNumber {
    /** itemNumberId */
    itemNumberId?: ItemNumberId1;
    /** codeShareDetails[] */
    codeShareDetails?: Array<CodeShareDetails>;
    /** priceTicketing */
    priceTicketing?: PriceTicketing;
}
