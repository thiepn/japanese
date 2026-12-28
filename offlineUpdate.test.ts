import {test} from "node:test";
import assert from "node:assert/strict";
import {mayActivateWaitingWorker, requestWaitingActivation} from "./offlineUpdate";
test("waiting update requires the requesting window to be the only open app window",()=>{
 assert.equal(mayActivateWaitingWorker("a",[{id:"a"}]),true);
 for(const windows of [[],[{id:"b"}],[{id:"a"},{id:"b"}]])assert.equal(mayActivateWaitingWorker("a",windows),false);
 assert.equal(mayActivateWaitingWorker(undefined,[{id:"a"}]),false);
});
test("new worker acknowledgement distinguishes other tabs and unsupported older workers",async()=>{
 for(const status of ["activating","other-tabs"] as const){
   const worker={postMessage(_msg:unknown,ports:Transferable[]){const reply=ports[0] as MessagePort;reply.postMessage(status);reply.close()}};
   assert.equal(await requestWaitingActivation(worker,15000),status);
 }
 const older={postMessage(_msg:unknown,ports:Transferable[]){(ports[0] as MessagePort).close()}};
 assert.equal(await requestWaitingActivation(older,10),"unsupported");
});
