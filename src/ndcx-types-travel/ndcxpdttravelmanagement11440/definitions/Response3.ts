import { ChangeFees1 } from "./ChangeFees1";
import { Commission4 } from "./Commission4";
import { DataLists6 } from "./DataLists6";
import { Metadata3 } from "./Metadata3";
import { OrderReshopProcessing } from "./OrderReshopProcessing";
import { PaxGroup5 } from "./PaxGroup5";
import { Payments2 } from "./Payments2";
import { ReshopResults } from "./ReshopResults";
import { ShoppingResponse2 } from "./ShoppingResponse2";
import { Warning3 } from "./Warning3";

/**
 * Response
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderReshopRS_v1`
 */
export interface Response3 {
    /** ChangeFees */
    ChangeFees?: ChangeFees1;
    /** Commission */
    Commission?: Commission4;
    /** DataLists */
    DataLists?: DataLists6;
    /** Metadata */
    Metadata?: Metadata3;
    /** OrderReshopProcessing */
    OrderReshopProcessing?: OrderReshopProcessing;
    /** PaxGroup */
    PaxGroup?: PaxGroup5;
    /** Payments[] */
    Payments?: Array<Payments2>;
    /** ReshopResults */
    ReshopResults?: ReshopResults;
    /** ShoppingResponse */
    ShoppingResponse?: ShoppingResponse2;
    /** Warning[] */
    Warning?: Array<Warning3>;
}
