import { parentPort, workerData } from "worker_threads";
 
function factorial(n: number): number {
    for (let i = 0; i < n; i++) {
        // console.log(i.toString());
    }
  return factorial(n - 1) * n;
}
 
parentPort.postMessage(
  factorial(workerData.value)
);
