import { Commission2 } from "./Commission2";
import { DataLists3 } from "./DataLists3";
import { Order3 } from "./Order3";
import { TicketDocInfos } from "./TicketDocInfos";
import { Warning2 } from "./Warning2";

/**
 * Response
 * @targetNSAlias `__tns__`
 * @targetNamespace `http://xml.amadeus.com/2010/06/Travel_OrderViewRS_v1`
 */
export interface Response2 {
    /** Commission */
    Commission?: Commission2;
    /** DataLists */
    DataLists?: DataLists3;
    /** OrdViewMetadataType */
    Metadata?: string;
    /** Order[] */
    Order?: Array<Order3>;
    /** OrderViewProcessType */
    OrderViewProcessing?: string;
    /** TicketDocInfos */
    TicketDocInfos?: TicketDocInfos;
    /** Warning[] */
    Warning?: Array<Warning2>;
}
