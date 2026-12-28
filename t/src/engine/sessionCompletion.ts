import type {SessionCheckpoint} from '../domain/types';

/** True only when every planned card has one recorded result. */
export function checkpointReadyToComplete(checkpoint:SessionCheckpoint|null|undefined):boolean{
 if(!checkpoint?.items.length||checkpoint.completedItemIds.length!==checkpoint.items.length||checkpoint.results.length!==checkpoint.items.length)return false;
 const ids=new Set(checkpoint.items.map(item=>item.id)),completed=new Set(checkpoint.completedItemIds),results=new Set(checkpoint.results.map(result=>result.itemId));
 return ids.size===checkpoint.items.length&&completed.size===ids.size&&results.size===ids.size&&[...ids].every(id=>completed.has(id)&&results.has(id));
}
