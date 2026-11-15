# Reproducibility: Kubernetes

Code

Kubernetes creates an application and keeps it running. You declare the desired state. Controllers keep the cluster on that state, and a stable address hides which process is actually answering.

[Figure 1](#fig-kubernetes) (ByteByteGo) is the picture for the walk-through below: a deployment spec enters the control plane, worker nodes run the containers, and users arrive through an Ingress or Gateway.

[![](../figures/kubernetes.jpg)](https://blog.bytebytego.com/)

Figure 1: How Kubernetes creates and keeps an application running: deployment spec, control plane, worker nodes, Service, and Ingress (ByteByteGo).

## 1 From a spec to a running app

1.  You describe the desired state in a `deployment.yaml` file. An engineer, a CI job, or a GitOps tool can write that file. The example on the figure is version 2 of the checkout, with four replicas.
2.  The **API server** validates the Deployment and stores the desired state in **etcd**. etcd is the persistent database of Kubernetes resources: replica counts, existing Pods and nodes, and which Pod is assigned where.
3.  The **controller manager** runs the controllers. Their job is to make the actual state match the desired state. When a Deployment asks for four replicas, the controllers create and keep four Pods.
4.  The **scheduler** decides where each Pod runs. It assigns Pods to worker nodes from free CPU and memory, placement rules, and any other constraints.
5.  The **worker nodes** run the assigned Pods. Each node has a **container runtime** that downloads the image and starts the container. The **kubelet** tracks which Pods belong on that node and checks that they keep running. `kube-proxy` handles Service traffic on the node.
6.  Once the Pods are running, a **Service** is a stable endpoint in front of them. It routes to Pods whose labels match, such as `app=checkout` on the figure.
7.  An **Ingress** or **Gateway** exposes that Service to users outside the cluster. The browser talks to the entry point, not to a particular Pod.

## 2 Lexicon

Pod  
The smallest thing Kubernetes runs. One or more containers that share a network address and are scheduled together.

Deployment  
The object that says how many Pods you want, from which image, and how to replace them.

Replica  
One copy of the Pod. Four replicas means four Pods of the same application.

API server  
The front door of the control plane. Every change is checked here before it is stored.

etcd  
The cluster’s database. Desired state and current assignments live here.

Controller manager  
The process that runs the control loops. It notices drift and asks for the missing Pods.

Scheduler  
The process that picks a worker node for each Pod that does not yet have one.

Kubelet  
The agent on a worker node. It starts the Pods the scheduler assigned and reports whether they are healthy.

Container runtime  
The program on the node that pulls the image and runs the container (for example containerd).

Service  
A stable name and address for a set of Pods. Clients use the Service. The Pods behind it can come and go.

Ingress  
A rule that maps an external HTTP address onto a Service inside the cluster.

Gateway  
A newer entry-point object with the same job as Ingress: publish a Service to clients outside the cluster.

## Reuse

MIT

## Citation

BibTeX citation:

``` quarto-appendix-bibtex
@online{untitled,
  author = {},
  title = {Reproducibility: {Kubernetes}},
  url = {https://bastienchassagnol.github.io/industrialise-bioinformatic-applications/reproducibility/kubernetes.html},
  langid = {en-GB}
}
```

For attribution, please cite this work as:

“Reproducibility: Kubernetes.” n.d. <https://bastienchassagnol.github.io/industrialise-bioinformatic-applications/reproducibility/kubernetes.html>.
