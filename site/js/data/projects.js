const TOPICS = {
  kubernetes: { en: "Kubernetes", ko: "쿠버네티스" },
  availability: { en: "High availability", ko: "고가용성" },
  monitoring: { en: "Monitoring", ko: "모니터링" },
  automation: { en: "IaC & CI/CD", ko: "IaC와 CI/CD" },
  serverless: { en: "Serverless", ko: "서버리스" },
};

const PROJECTS = [
  {
    id: "ha-failover",
    type: "main",
    topics: ["kubernetes", "availability"],
    year: "2026",
    title: {
      en: "Failure Recovery on EKS Multi-AZ",
      ko: "EKS Multi-AZ 장애 복구 검증",
    },
    summary: {
      en: "Set up the Kubernetes deployment and HTTPS entry path so the service survives failures on EKS, then broke pods, nodes, and a whole zone to confirm recovery within 60 seconds.",
      ko: "EKS에서 서비스가 장애를 견디도록 Kubernetes 배포 설정과 HTTPS 접속 경로를 구성하고, 파드, 노드, 가용 영역 장애를 일으켜 60초 안에 복구되는 것을 확인했습니다.",
    },
    meta: {
      period: "2026.09 – 2026.10",
      team: { en: "Team project", ko: "팀 프로젝트" },
      role: { en: "Kubernetes, HTTPS entry path", ko: "Kubernetes, HTTPS 접속 경로" },
    },
    points: {
      en: [
        "Recovered on the remaining nodes within 60 seconds after node and zone failures",
        "No pod restarts during the database failover, after splitting liveness and readiness checks",
        "HTTPS entry path built with Route 53, ACM, and ALB",
      ],
      ko: [
        "노드와 가용 영역 장애 시 60초 안에 남은 노드로 복구",
        "liveness와 readiness 분리로 DB 장애 전환 중 파드 재시작 0회",
        "Route 53, ACM, ALB로 HTTPS 접속 경로 구성",
      ],
    },
    sections: [
      {
        heading: { en: "Project goal", ko: "프로젝트 목표" },
        body: {
          en: "When orders flood in at an event launch, losing one server or one Availability Zone can make orders fail, disappear, or get saved twice. Splitting a service across two zones doesn't show whether the remaining zone actually takes over, so we tested it by causing real failures. We ran a commerce service on EKS and RDS Multi-AZ across two zones in Seoul and injected pod, node, zone, and database failures while orders kept coming in. To pass, the service had to recover within 60 seconds with no lost or duplicate orders.",
          ko: "이벤트 오픈처럼 주문이 한꺼번에 몰리는 시점에 서버나 가용 영역 하나가 멈추면, 주문이 실패하거나 유실, 중복될 수 있습니다. 가용 영역을 나눠 두는 것만으로는 남은 쪽이 요청을 이어받는지 알 수 없어, 장애를 실제로 일으켜 확인했습니다. 서울 리전 두 가용 영역에 EKS와 RDS Multi-AZ로 커머스 서비스를 올리고, 주문이 들어오는 중에 파드, 노드, 가용 영역, DB 장애를 주입했습니다. 통과 기준은 60초 안의 서비스 복구와 주문 유실 0건, 중복 0건입니다.",
        },
      },
      {
        heading: { en: "Key decisions", ko: "주요 판단" },
        body: { en: "", ko: "" },
        list: {
          en: [
            "ALB with a NodePort. An NLB works at L4 and can't redirect HTTP to HTTPS, and the AWS Load Balancer Controller needed its own install and IAM setup. I put ingress-nginx on a NodePort behind the ALB.",
            "TLS ends at the ALB. ACM issues and renews the certificate, so the cluster holds no certificates.",
            "Split health checks. A database outage hits every node the same way, so an ALB check on the database would drop all nodes at once. The ALB checks nodes through /healthz, and the readinessProbe checks the database through /health.",
          ],
          ko: [
            "ALB와 NodePort: NLB는 L4라 HTTP를 HTTPS로 리다이렉트할 수 없고, AWS Load Balancer Controller는 별도 설치와 IAM 구성이 필요했습니다. ALB 뒤에 ingress-nginx를 NodePort로 연결했습니다.",
            "TLS는 ALB에서 종료: ACM이 인증서 발급과 갱신을 맡아 클러스터에 인증서를 둘 필요가 없습니다.",
            "헬스체크 분리: DB 장애는 모든 노드에 똑같이 영향을 줍니다. ALB가 DB까지 확인하면 노드가 한꺼번에 빠지므로, ALB는 /healthz로 노드만, readinessProbe는 /health로 DB 연결을 확인합니다.",
          ],
        },
      },
      {
        heading: { en: "Networking: HTTPS entry path with Route 53, ACM, and ALB", ko: "네트워크: Route 53, ACM, ALB로 HTTPS 접속 경로 구성" },
        body: { en: "", ko: "" },
        list: {
          en: [
            "beaver-shop.cloud points to the ALB through a Route 53 A alias record",
            "The 443 listener ends TLS with an ACM certificate (TLS 1.2 and 1.3), and port 80 redirects to 443 with a 301",
            "Only requests for the registered host reach the target group; everything else gets a 403",
            "The target group sends traffic to NodePort 30887 on nodes that pass /healthz, and ingress-nginx routes it to the app Service",
            "The node group runs 2 to 4 nodes, one in each zone",
          ],
          ko: [
            "Route 53 A 별칭 레코드로 beaver-shop.cloud를 ALB에 연결",
            "443 리스너에서 ACM 인증서로 TLS 종료(TLS 1.2, 1.3), 80은 443으로 301 리다이렉트",
            "등록된 호스트만 대상 그룹으로 전달하고 나머지 요청은 403으로 차단",
            "대상 그룹은 /healthz를 통과한 노드의 NodePort 30887로만 전달, ingress-nginx가 앱 Service로 라우팅",
            "노드 그룹은 최소 2대, 최대 4대로 두고 가용 영역마다 1대씩 배치",
          ],
        },
        figure: "assets/diagrams/ha-failover-ingress.png",
      },
      {
        heading: { en: "Kubernetes: deployment settings for availability", ko: "Kubernetes: 고가용성 배포 설정" },
        body: {
          en: "The manifests are split into app.yaml, ingress.yaml, hpa.yaml, and pdb.yaml.",
          ko: "매니페스트는 app.yaml, ingress.yaml, hpa.yaml, pdb.yaml로 나눠 관리했습니다.",
        },
        list: {
          en: [
            "HPA: 2 to 4 pods at 60% of the CPU request, with a 60-second scale-down window",
            "Spreading: pod counts across zones and nodes differ by at most one, with a PDB of minAvailable 1",
            "Rollouts: maxSurge 1 and maxUnavailable 0, and a new pod must stay Ready for 10 seconds before replacing an old one",
            "Shutdown: a 10-second preStop wait so the ALB and Service stop sending traffic first",
            "Probes: liveness checks only that the app responds through /live, and readiness also checks the database through /health",
          ],
          ko: [
            "HPA: CPU 요청량 대비 60% 기준으로 파드 2개에서 4개 사이 조절, 축소 안정화 60초",
            "분산 배치: 가용 영역과 노드 간 파드 수 차이 1 이하, PDB minAvailable 1",
            "롤링 업데이트: maxSurge 1, maxUnavailable 0, 새 파드가 10초간 Ready를 유지한 뒤 교체",
            "종료 처리: preStop 10초 대기로 ALB와 Service가 요청 대상을 먼저 바꾸도록 설정",
            "상태 확인: liveness는 /live로 앱 응답만, readiness는 /health로 DB 연결까지 확인",
          ],
        },
      },
      {
        heading: { en: "Application: Flask service for failure testing", ko: "애플리케이션: 장애 검증용 Flask 서비스" },
        body: {
          en: "I built a Flask app with accounts, products, cart, orders, and stock. It records both successful and failed orders, and the team used those records to check each test for lost or duplicate orders. The page header shows which pod served the request, so a pod switch during a failure is visible right away.",
          ko: "회원, 상품, 장바구니, 주문, 재고 기능을 갖춘 Flask 앱을 만들었습니다. 성공과 실패 주문을 모두 DB에 기록해, 팀이 장애 후 주문 유실과 중복을 판정하는 기준으로 썼습니다. 화면에는 응답한 파드 이름을 표시해 장애 중 파드 전환을 바로 볼 수 있게 했습니다.",
        },
      },
      {
        heading: { en: "Results", ko: "검증 결과" },
        body: { en: "", ko: "" },
        list: {
          en: [
            "Traffic spike: pods scaled from 2 to 4 and back to 2, with no probe failures",
            "Pod failure: all 88 requests succeeded while pods were deleted",
            "Node failure: recovered in 59 seconds, with no failed requests after recovery",
            "Zone failure: recovered in the remaining zone in 50 seconds, with no failed requests after recovery",
            "Database failure: no pod restarts during the failover, and no lost or duplicate orders",
          ],
          ko: [
            "트래픽 급증: 파드 2개에서 4개로 확장 후 2개로 복귀, probe 실패 없음",
            "파드 장애: 파드 삭제 중 요청 88건 모두 성공",
            "노드 장애: 59초 만에 복구, 복구 후 요청 실패 0건",
            "가용 영역 장애: 50초 만에 남은 영역에서 복구, 복구 후 요청 실패 0건",
            "DB 장애: 전환 중 파드 재시작 0회, 주문 유실과 중복 0건",
          ],
        },
        figure: "assets/diagrams/ha-failover-hpa.png",
      },
      {
        heading: { en: "Next steps", ko: "개선 방안" },
        body: { en: "", ko: "" },
        list: {
          en: [
            "ingress-nginx reached end of maintenance in March 2026, so the next step is a Gateway API controller or the AWS Load Balancer Controller. With the AWS Load Balancer Controller, the ALB targets pod IPs directly and the NodePort hop goes away.",
            "Shorter health check intervals and thresholds on the target group would cut recovery time after a node failure.",
          ],
          ko: [
            "ingress-nginx는 2026년 3월 유지보수가 종료되어 Gateway API 기반 컨트롤러나 AWS Load Balancer Controller로 옮길 계획입니다. AWS Load Balancer Controller를 쓰면 ALB가 파드 IP를 바로 대상으로 삼아 NodePort 단계가 빠집니다.",
            "대상 그룹의 헬스체크 간격과 임계값을 줄이면 노드 장애 시 복구 시간을 더 줄일 수 있습니다.",
          ],
        },
      },
    ],
    tags: ["Kubernetes", "EKS", "ALB", "RDS Multi-AZ"],
    stack: ["EKS", "Kubernetes", "ALB", "Route 53", "RDS"],
    tint: "#8c4fff",
    flow: ["route53", "elb", { zones: ["AZ a", "AZ c"], steps: ["eks", "rds"] }],
    diagram: null,
    figure: "assets/diagrams/ha-failover.png",
    links: { github: "https://github.com/ktcloud-basic-team02" },
  },
  {
    id: "iot-streaming",
    type: "main",
    topics: ["kubernetes", "automation"],
    year: "2026",
    title: { en: "Real-Time IoT Pipeline on EKS", ko: "EKS 기반 실시간 IoT 파이프라인" },
    summary: { en: "I built a pipeline on EKS that stores sensor data and sends a Slack alert when a reading passes a threshold. I then reworked it so no data is lost when pods are killed or redeployed, and checked the result with load and failure tests.", ko: "센서 데이터를 받아 저장하고 기준값을 넘으면 Slack으로 알리는 파이프라인을 EKS에 구축했습니다. 이후 파드가 강제로 종료되거나 배포 중이어도 데이터를 잃지 않도록 구조를 고쳤고, 부하 테스트와 장애 테스트로 결과를 확인했습니다." },
    meta: {
      period: "2026.08 – 2026.12",
      team: { en: "Personal", ko: "개인" },
    },
    points: {
      en: [
        "No data lost (600 records during forced pod kills, 300 during a redeploy)",
        "28 tests in CI",
        "Bottleneck located at about 227 rps",
        "About 1 USD for the whole verification",
      ],
      ko: [
        "데이터 유실 0건 (파드 강제 종료 중 600건, 재배포 중 300건)",
        "테스트 28개",
        "최대 약 227 rps에서 병목 위치 확인",
        "검증 비용 약 1 USD",
      ],
    },
    sections: [
      {
        heading: { en: "Background and goal", ko: "배경과 목표" },
        body: { en: "QuizLab was a serverless project built on Lambda, so it didn't involve containers or Kubernetes. I started this project to build and run a cluster. The first goal was data flowing end to end, from ingestion to alerts. When I reviewed the code later, I found that data arriving while the processor restarted was lost. So I set a second goal: no data lost when a service stops or fails, and an alert whenever something goes wrong.", ko: "QuizLab은 Lambda 중심의 서버리스 구조여서 컨테이너와 Kubernetes를 다루지 않았습니다. 클러스터를 구성하고 운영하는 경험을 쌓기 위해 이 프로젝트를 시작했습니다. 1차 구축의 목표는 데이터가 수집부터 알림까지 끝까지 흐르는 것이었습니다. 이후 코드를 다시 점검하니, 처리 서비스가 재시작되면 그 사이에 들어온 데이터가 사라지는 구조였습니다. 그래서 두 번째 목표를 \"서비스가 멈추거나 실패해도 데이터를 잃지 않고, 문제가 생기면 알림으로 알 수 있는 상태\"로 정했습니다." },
      },
      {
        heading: { en: "Architecture", ko: "아키텍처" },
        body: { en: "Four services on EKS handle ingestion, stream processing, alerting, and reads. The ingestion API writes readings to Kinesis, and the processor stores them in DynamoDB. The alerting service sends readings over the threshold to Slack, and the read API only reads from DynamoDB. Each service gets only the permissions it needs through IRSA. Infrastructure is defined in Terraform. Deployment uses separate app and manifest repositories: GitHub Actions builds images and updates tags, and ArgoCD applies them to the cluster. Monitoring is split between Prometheus inside the cluster and CloudWatch alarms outside it. The diagram below is from the first version and will be updated.", ko: "수집, 스트림 처리, 알림, 조회를 맡는 서비스 4개를 EKS에 배포했습니다. 수집 API가 센서 데이터를 Kinesis에 쓰면 처리 서비스가 DynamoDB에 저장합니다. 알림 서비스는 기준값을 넘는 데이터를 Slack으로 보내고, 조회 API는 DynamoDB를 읽기만 합니다. 각 서비스는 IRSA로 필요한 권한만 받습니다. 인프라는 Terraform으로 정의했습니다. 배포는 앱 레포와 매니페스트 레포를 나눴습니다. GitHub Actions가 이미지를 빌드하고 태그를 갱신하면 ArgoCD가 클러스터에 반영합니다. 모니터링은 클러스터 안의 Prometheus와 클러스터 밖의 CloudWatch 알람으로 나눠 두었습니다. 아래 그림은 1차 구축 기준이며, 갱신할 예정입니다." },
      },
      {
        heading: { en: "What I did", ko: "내가 한 일" },
        body: { en: "", ko: "" },
        list: {
          en: [
            "<b>Resume from a saved position.</b> The processor started from the latest position in the stream every time, so data that arrived during a restart could never be read again. I now save the last processed position to DynamoDB after each batch and resume from the next one after a restart.",
            "<b>Allow duplicates instead of losing data.</b> Processing and saving the position can't be done atomically, so a crash right before saving means a record is processed twice. Losing data is worse than a duplicate, so I accepted that. The storage key is derived from the record content so reprocessing gives the same result, and the alerting service remembers recent record numbers so it doesn't send the same alert twice.",
            "<b>Set aside records that keep failing.</b> One record that keeps failing would block everything behind it. Records are retried three times with growing intervals, then moved to an SQS queue so processing can move on. I wrote a script to put them back into the stream once the cause is fixed.",
            "<b>Two layers of alerts.</b> I wrote six Prometheus alert rules for processing lag, stalled position saving, and failed records. If the whole cluster stops, Prometheus stops with it, so three CloudWatch alarms watch the same conditions from outside. Each alert links to a runbook.",
            "<b>Catch problems before deployment.</b> Every PR runs 28 tests, Terraform checks, and an image security scan. Only changed services are built instead of all four, and image tags are pinned to the commit hash so a tag always points to the same image.",
          ],
          ko: [
            "<b>처리 위치를 저장해 재시작해도 이어 읽게 했습니다.</b> 처리 서비스는 시작할 때마다 스트림의 최신 위치부터 읽고 있었습니다. 그래서 재시작하는 동안 들어온 데이터는 다시 읽을 방법이 없었습니다. 배치를 처리할 때마다 마지막으로 처리한 위치를 DynamoDB에 저장하고, 재시작하면 그 다음부터 읽도록 바꿨습니다.",
            "<b>데이터를 잃는 대신 중복을 허용했습니다.</b> 처리와 위치 저장을 한 번에 묶을 수 없어서, 저장 직전에 서비스가 죽으면 같은 데이터를 한 번 더 처리하게 됩니다. 데이터를 잃는 것보다 중복이 낫다고 판단했습니다. 대신 같은 데이터를 다시 처리해도 결과가 같도록 저장 키를 데이터 내용으로 정했습니다. 알림은 최근 처리한 번호를 기억해 같은 알림을 다시 보내지 않게 했습니다.",
            "<b>실패한 데이터는 따로 모아 두었습니다.</b> 데이터 한 건이 계속 실패하면 그 뒤의 데이터도 처리되지 않습니다. 세 번까지 간격을 늘려 가며 재시도하고, 그래도 실패하면 SQS 큐에 따로 넣고 다음 데이터로 넘어가게 했습니다. 큐에 쌓인 데이터는 원인을 고친 뒤 스트림에 다시 넣을 수 있도록 스크립트를 만들었습니다.",
            "<b>문제를 알아챌 수 있게 알림을 두 겹으로 만들었습니다.</b> 처리 지연, 위치 저장 중단, 실패 데이터 발생 같은 상황에 Prometheus 알림 규칙 6개를 만들었습니다. 클러스터가 통째로 멈추면 Prometheus도 함께 멈추기 때문에, 같은 상황을 CloudWatch 알람 3개로 한 번 더 감시했습니다. 알림마다 대응 순서를 적은 런북을 연결했습니다.",
            "<b>배포 전에 문제를 걸러내도록 CI를 바꿨습니다.</b> PR마다 테스트 28개와 Terraform 검사, 이미지 보안 스캔을 실행하도록 했습니다. 이전에는 매번 서비스 4개를 모두 빌드했지만, 변경된 서비스만 빌드하도록 바꿨습니다. 이미지 태그는 커밋 해시로 고정해 같은 태그가 다른 이미지를 가리키지 않게 했습니다.",
          ],
        },
      },
      {
        heading: { en: "Troubleshooting", ko: "트러블슈팅" },
        body: { en: "", ko: "" },
        list: {
          en: [
            "<b>Readings in the same second overwrote each other.</b> The DynamoDB sort key was in seconds, so a second reading from the same device in one second replaced the first. There was no error, so I missed it in the first version. Changing the sort key to milliseconds fixed it.",
            "<b>The HPA couldn't read CPU usage.</b> During load testing the HPA showed CPU as unknown and didn't add pods. The node security group was blocking the metrics-server port. I added the rule in Terraform.",
            "<b>New pods got no requests.</b> The HPA scaled the API from 2 to 5 pods, but requests still went to the first 2. The load testing tool kept reusing its first connections. With connection reuse turned off, requests spread across all 5.",
            "<b>Slack alerts were sent twice during deployments.</b> Old and new pods read the same records during a rollout. The first version skipped records using numbers kept in memory. Once I found the cause was the overlap of two pods, I changed the alerting service to stop the old pod before starting the new one.",
            "<b>Pods weren't scheduled despite free CPU and memory.</b> The cause was the per-node pod limit. I changed how nodes assign IP addresses instead of using larger instances, at no extra cost. I first changed this with a command, which disappeared when the cluster was recreated, so I moved it into Terraform.",
          ],
          ko: [
            "<b>같은 초에 들어온 데이터가 서로 덮어써졌습니다.</b> DynamoDB 정렬 키가 초 단위여서, 한 기기가 1초에 두 번 보내면 두 번째 데이터가 첫 번째를 덮어썼습니다. 에러가 나지 않아 1차 구축 때는 발견하지 못했습니다. 정렬 키를 밀리초 단위로 바꿔 해결했습니다.",
            "<b>HPA가 CPU 사용량을 읽지 못했습니다.</b> 부하 테스트 중 HPA가 CPU 값을 unknown으로 표시해 파드를 늘리지 않았습니다. 원인은 노드 보안 그룹이 metrics-server 포트를 막고 있던 것이었습니다. Terraform에 보안 그룹 규칙을 추가해 해결했습니다.",
            "<b>파드를 늘렸는데 새 파드에 요청이 가지 않았습니다.</b> HPA가 API 파드를 2개에서 5개로 늘렸지만, 요청은 기존 2개에만 몰렸습니다. 부하 테스트 도구가 처음 맺은 연결을 계속 재사용했기 때문입니다. 연결 재사용을 끄고 다시 측정하니 5개에 고르게 나뉘었습니다.",
            "<b>배포 중 Slack 알림이 두 번씩 발송됐습니다.</b> 배포 중에 기존 파드와 새 파드가 같은 데이터를 함께 읽었습니다. 1차 구축에서는 처리한 번호를 메모리에 기록해 건너뛰었습니다. 이후 원인이 두 파드가 동시에 떠 있는 구간이라는 것을 알고, 알림 서비스는 기존 파드를 먼저 내린 뒤 새 파드를 띄우도록 배포 방식을 바꿨습니다.",
            "<b>CPU와 메모리가 남는데 파드가 배치되지 않았습니다.</b> 노드당 파드 수 제한 때문이었습니다. 인스턴스를 키우는 대신 노드의 IP 할당 방식을 바꿔 추가 비용 없이 해결했습니다. 처음에는 이 설정을 명령어로 바꿔서 클러스터를 다시 만들면 사라졌고, 이후 Terraform 코드로 옮겼습니다.",
          ],
        },
      },
      {
        heading: { en: "Results", ko: "결과" },
        body: { en: "Failure tests compared records sent with records stored. Load tests ran for 11 minutes with k6. Testing took 3.5 hours and cost about 1 USD.", ko: "장애 테스트는 보낸 건수와 저장된 건수를 비교했고, 부하 테스트는 k6로 11분 동안 진행했습니다. 테스트에는 3.5시간, 비용은 약 1 USD가 들었습니다." },
        list: {
          en: [
            "Killed the processor pod while sending data: 600 of 600 records stored, and the new pod resumed within 5 seconds.",
            "Redeployed the processor: 300 of 300 records stored.",
            "Set an invalid Slack URL: 1,513 failed alerts queued, and both CloudWatch and Prometheus alerts fired.",
            "Sent 106,601 requests with a 0.07% failure rate. At about 227 rps both nodes hit 100% CPU.",
            "Kinesis had zero throttling at about 20% utilization, so it wasn't the bottleneck. Processing lag peaked at 187 seconds and recovered about 3 minutes after the load ended.",
          ],
          ko: [
            "데이터를 보내는 중에 처리 파드를 강제로 종료했습니다. 600건 중 600건이 저장됐고, 새 파드는 5초 안에 이어 읽었습니다.",
            "처리 서비스를 재배포했습니다. 300건 중 300건이 저장됐습니다.",
            "Slack 주소를 잘못된 값으로 바꿨습니다. 실패한 알림 1,513건이 큐에 쌓였고, CloudWatch와 Prometheus 알림이 모두 울렸습니다.",
            "요청 106,601건을 보냈고 실패율은 0.07%였습니다. 최대 약 227 rps에서 노드 2대의 CPU가 모두 100%에 도달했습니다.",
            "Kinesis는 스로틀링 0건, 사용률 약 20%로 병목이 아니었습니다. 처리 지연은 최대 187초까지 늘었다가, 부하가 끝나고 약 3분 만에 회복됐습니다.",
          ],
        },
      },
      {
        heading: { en: "Limits and next steps", ko: "한계와 다음 단계" },
        body: { en: "", ko: "" },
        list: {
          en: [
            "<b>Response time missed the target.</b> p95 latency was 5.35 seconds against a 300 ms target. To save cost I tested on two small t3.small nodes, and the load tool ran on the same nodes and shared their CPU. I read the number as showing where the bottleneck is rather than the service's real performance. Adding pods without adding nodes didn't raise throughput, so the next step is node autoscaling and running the load tool separately before measuring again.",
            "<b>Only one processor runs.</b> The stream has one shard, so two processors would both handle the same data. At this scale one is right. How processors would split shards when the shard count grows is written up in the design doc.",
            "<b>Some tests weren't run.</b> Node replacement, catching up after a long outage, and permission errors weren't tested for lack of time, and neither was replaying the 1,513 queued records. They're recorded as not run in the verification doc.",
            "<b>Not currently deployed.</b> I deleted all AWS resources after verification to save cost. The same environment can be recreated from the Terraform code at any time.",
          ],
          ko: [
            "<b>응답 시간이 목표에 미달했습니다.</b> p95 응답 시간이 5.35초로, 목표한 300ms를 넘었습니다. 비용 때문에 작은 노드(t3.small) 2대로 테스트했고, 부하 테스트 도구도 같은 노드에서 실행해 CPU를 나눠 썼습니다. 그래서 이 수치는 서비스의 실제 성능보다 병목이 어디인지를 보여 주는 결과로 해석했습니다. 파드만 늘리고 노드를 늘리지 않으면 처리량이 늘지 않는다는 것을 확인했고, 다음 단계는 노드 오토스케일 적용과 부하 도구 분리 후 재측정입니다.",
            "<b>처리 서비스를 하나만 띄웠습니다.</b> 스트림 샤드가 1개여서, 처리 서비스를 2개 띄우면 같은 데이터를 둘 다 처리하게 됩니다. 이 규모에서는 하나가 맞다고 판단했습니다. 샤드를 늘릴 때 처리 서비스끼리 샤드를 나눠 갖는 방법은 설계 문서에 정리해 두었습니다.",
            "<b>하지 못한 테스트가 있습니다.</b> 노드 교체, 장시간 중단 후 따라잡기, 권한 오류 대응은 시간이 부족해 실행하지 못했습니다. 큐에 쌓인 1,513건을 다시 넣는 것도 확인하지 못했습니다. 검증 문서에 미실시로 기록해 두었습니다.",
            "<b>지금은 배포되어 있지 않습니다.</b> 비용을 줄이기 위해 검증이 끝난 뒤 AWS 리소스를 모두 삭제했습니다. Terraform 코드로 언제든 같은 환경을 다시 만들 수 있습니다.",
          ],
        },
      },
    ],
    tags: ["EKS", "Kinesis", "DynamoDB", "Terraform", "Argo CD", "Prometheus", "k6"],
    stack: ["EKS", "Kinesis", "DynamoDB", "Terraform"],
    tint: "#ed7100",
    flow: ["kinesis", "eks", "dynamodb"],
    diagram: null,
    figure: "assets/diagrams/iot-streaming.png",
    links: { github: "https://github.com/heeyeon-yang/iot-streaming-platform" },
  },
  {
    id: "quizlab",
    type: "main",
    topics: ["serverless", "automation"],
    year: "2026",
    title: { en: "QuizLab: Serverless AI Quiz Platform", ko: "QuizLab: 서버리스 AI 퀴즈 플랫폼" },
    summary: {
      en: "When a lecture PDF is uploaded to S3, an asynchronous pipeline split into Lambda and SQS creates practice questions with Amazon Bedrock. The infrastructure is defined in Terraform.",
      ko: "강의 자료 PDF를 S3에 올리면 Lambda와 SQS로 나눈 비동기 파이프라인이 Amazon Bedrock으로 연습 문제를 만듭니다. 인프라는 Terraform으로 구축했습니다.",
    },
    meta: {
      period: "2026.06 – 2026.07",
      team: { en: "Personal", ko: "개인" },
    },
    points: {
      en: [
        "No NAT Gateway, saving an estimated $45 a month",
        "Failed quiz jobs retried through a queue instead of being dropped",
      ],
      ko: [
        "NAT Gateway 없이 월 약 $45 예상 비용 절감",
        "실패한 퀴즈 생성 작업은 버려지지 않고 큐로 재시도",
      ],
    },
    sections: [
      {
        heading: { en: "Overview", ko: "개요" },
        body: {
          en: "QuizLab turns uploaded lecture notes in PDF form into practice questions using generative AI. It builds on a learning service idea I planned in university, which won an award at a startup competition, and implements it on AWS with the focus on infrastructure design. All infrastructure is defined in Terraform, and the design avoids a NAT Gateway to keep costs down while making sure no request is lost.",
          ko: "QuizLab은 강의 자료 PDF를 올리면 생성형 AI가 연습 문제를 만들어 주는 서비스입니다. 대학 시절 기획해 창업 공모전에서 장려상을 받은 학습 서비스 아이디어를 바탕으로, 인프라 설계와 구축에 초점을 맞춰 AWS에 구현했습니다. 모든 인프라를 Terraform으로 정의했고, NAT Gateway 없이 비용을 줄이면서도 요청이 유실되지 않도록 구성했습니다.",
        },
      },
      {
        heading: { en: "Architecture", ko: "설계" },
        body: {
          en: "Each PDF upload to S3 triggers a Lambda function that places a job on SQS; a second function picks it up, extracts the PDF text, generates questions with Amazon Bedrock, and saves them to a separate bucket. Without a NAT Gateway, the Lambda functions run outside the VPC and reach AWS services directly. No web app was built; the EC2 Auto Scaling group behind CloudFront and an ALB serves only a guide page. The infrastructure is defined in Terraform.",
          ko: "PDF가 S3에 업로드되면 Lambda가 작업을 SQS에 넣고, 다른 Lambda가 작업을 꺼내 PDF 텍스트를 추출한 뒤 Amazon Bedrock으로 문제를 생성해 별도 버킷에 저장합니다. NAT Gateway를 두지 않는 대신 Lambda는 VPC 밖에서 AWS 서비스에 접근합니다. 웹 앱은 만들지 않았고, CloudFront와 ALB 뒤의 EC2 Auto Scaling 그룹은 안내 페이지만 제공합니다. 인프라는 Terraform으로 구성했습니다.",
        },
      },
      {
        heading: { en: "Results", ko: "결과" },
        body: {
          en: "An end-to-end test from PDF upload to stored quiz emptied the queue and left nothing in the dead-letter queue. Skipping the NAT Gateway saves an estimated $45 a month. CloudWatch alarms cover only signals that mean something is actually broken, such as load balancer errors, unhealthy servers, function errors, and failed jobs, and send alerts by email.",
          ko: "PDF 업로드부터 퀴즈 저장까지 종단 테스트를 진행해, 큐가 모두 비워지고 실패 큐에 남은 작업이 없는 것을 확인했습니다. NAT Gateway를 두지 않아 월 약 45달러의 예상 비용을 줄였습니다. CloudWatch 알람은 로드밸런서 오류, 비정상 서버, 함수 오류, 실패 큐처럼 실제 장애를 뜻하는 신호에만 설정해 이메일로 받도록 했습니다.",
        },
      },
      {
        heading: { en: "Issue", ko: "이슈 대응" },
        body: {
          en: "The first version ran PDF parsing, question generation, and storage in a single Lambda function, so a timeout at any point dropped the request without a trace. I split it into a quick step that responds to the upload and a worker that does the generation, connected by SQS. Failed jobs are retried, jobs that keep failing are kept in a dead-letter queue, and each function's IAM permissions were narrowed to what it actually does.",
          ko: "처음에는 Lambda 하나가 PDF 처리, 문제 생성, 저장을 모두 맡아 중간에 시간이 초과되면 요청이 기록 없이 사라졌습니다. 업로드에 바로 응답하는 단계와 실제 생성 작업 단계로 나누고 SQS로 연결했습니다. 실패한 작업은 다시 시도하고 계속 실패하면 별도 큐에 남도록 했으며, 함수별 IAM 권한도 실제 역할에 맞게 줄였습니다.",
        },
      },
      {
        heading: { en: "Limits and next steps", ko: "한계와 개선" },
        body: { en: "To be added.", ko: "추가 예정입니다." },
      },
    ],
    tags: ["Lambda", "SQS", "Bedrock", "Terraform"],
    stack: ["Lambda", "SQS", "Bedrock", "CloudWatch"],
    tint: "#01a88d",
    flow: ["s3", { icon: "lambda", label: "Trigger" }, "sqs", { icon: "lambda", label: "Worker" }, "bedrock"],
    diagram: null,
    figure: "assets/diagrams/quizlab.png",
    figureSize: "narrow",
    links: { github: "https://github.com/heeyeon-yang/QuizLab" },
  },
  {
    id: "hybrid-privacy",
    type: "main",
    topics: ["kubernetes", "automation"],
    year: "2026",
    title: {
      en: "Hybrid Cloud Infrastructure for Privacy-Preserving Analytics",
      ko: "하이브리드 클라우드 개인정보 분석 인프라",
    },
    summary: { en: "A team of six built infrastructure that keeps raw personal data on premises and analyzes only pseudonymized data on AWS. I built the CI/CD pipeline that checks and deploys app code and pseudonymization rules, and the results app for checking analysis requests and export records.", ko: "원본 개인정보는 온프레미스에 두고, 가명처리한 데이터만 AWS에서 분석하는 인프라를 6명이 구축했습니다. 저는 앱 코드와 가명처리 규칙을 검사해 배포하는 CI/CD 파이프라인과, 분석 신청과 반출 기록을 확인하는 결과 조회 앱을 맡았습니다." },
    meta: {
      period: "2026.11 – 2026.12",
      team: { en: "Team project (6)", ko: "팀 프로젝트 (6명)" },
      role: { en: "CI/CD, results app", ko: "CI/CD, 결과 조회 앱" },
    },
    points: {
      en: [
        "Pseudonymization rule changes deploy only after passing a leak check on synthetic data",
        "Argo CD pulls from the gitops repo, so the cluster API is never exposed",
        "Commit SHA image tags for tracing production images and rolling back without a rebuild",
      ],
      ko: [
        "가명처리 규칙 변경은 합성 데이터 유출 검사를 통과해야 배포",
        "클러스터 API를 외부에 열지 않고 Argo CD가 gitops 레포를 가져와 배포",
        "커밋 SHA 이미지 태그로 운영 이미지 추적과 재빌드 없는 롤백",
      ],
    },
    sections: [
      {
        heading: { en: "Background and goal", ko: "배경과 목표" },
        body: { en: "Public institutions want to analyze data in the cloud, but moving raw personal data outside is a heavy burden. The team assumed an institution with a policy team that wants to analyze welfare data and a security team that wants to control raw data leaving the building. Following the Personal Information Protection Commission's pseudonymization guidelines, we kept raw data on premises and analyzed only pseudonymized data on AWS. My goal on the CI/CD side was to stop a bad change to the pseudonymization rules from leaking personal data, before it was deployed.", ko: "공공기관은 클라우드에서 데이터를 분석하고 싶어도, 원본 개인정보를 외부로 옮기는 데 부담이 큽니다. 팀은 복지 데이터를 분석하려는 정책기획팀과 원본 반출을 통제하려는 정보보호팀이 있는 기관을 가정했습니다. 개인정보보호위원회의 가명정보 처리 가이드라인에 따라, 원본은 온프레미스에 두고 가명처리한 데이터만 AWS에서 분석하는 구조를 목표로 정했습니다. CI/CD에서는 가명처리 규칙이 잘못 바뀌어 개인정보가 반출되는 일을 배포 전에 막는 것을 목표로 했습니다." },
      },
      {
        heading: { en: "Architecture", ko: "아키텍처" },
        body: { en: "The team split the work into six parts: AWS, CI/CD, security, monitoring, Kubernetes, and database and networking. Argo Workflows on the on-premises k3s cluster pseudonymizes the raw data, and only data that passes an adequacy review is exported to AWS. AWS checks it again with Macie and uses only data that passes for Athena analysis. The red dotted line in the diagram is the deployment flow I built.", ko: "팀은 AWS, CI/CD, 보안, 모니터링, Kubernetes, DB와 네트워크의 6개 파트로 역할을 나눴습니다. 온프레미스 k3s의 Argo Workflows가 원본을 가명처리하고, 적정성 검토를 통과한 데이터만 AWS로 반출합니다. AWS는 Macie로 한 번 더 검사하고, 통과한 데이터만 Athena 분석에 씁니다. 그림의 빨간 점선이 제가 맡은 배포 흐름입니다." },
      },
      {
        heading: { en: "What I did", ko: "내가 한 일" },
        body: { en: "", ko: "" },
        list: {
          en: [
            "<b>Checks built for pseudonymization rules.</b> Standard checks like secret scanning, static analysis, and vulnerability scans pass even when a rule is changed badly. I added a rule format check and a leak check. The leak check applies the rules to synthetic data with the same code as production and stops the build if any original value or column meant to be dropped remains. The rules folder needs approval from the security lead through CODEOWNERS before merging.",
            "<b>Argo CD pulls deployments.</b> For Jenkins to deploy with kubectl, the cluster API would have to be exposed and Jenkins given cluster permissions. Instead, Argo CD inside the cluster checks the gitops repo every 3 minutes. I didn't use webhooks either, since they also need an inbound path.",
            "<b>Split repos and commit SHA tags.</b> Code lives in the apps repo and deployment settings in the gitops repo. Jenkins tags images with the SHA of the main commit that passed the checks, and only edits the tag in gitops. A production image can be traced to its commit from the tag, and reverting the tag commit rolls back without a rebuild.",
            "<b>Separate Secrets per step.</b> If the raw database account and the AWS key were in one step, that single step could read raw data and send it out. The pseudonymization step that reads raw data and the export step that sends to AWS each get only their own Secret.",
            "<b>Results app.</b> If users could write queries, they could look up a specific person. The app sends only the round, analysis template, conditions, and purpose to Lambda, and Lambda builds SQL only from registered templates. Cells with fewer than five records are hidden inside the Athena query, so real values never reach the app.",
          ],
          ko: [
            "<b>가명처리 규칙 전용 검사</b>: 시크릿 검사, 정적 분석, 취약점 스캔 같은 표준 검사는 규칙이 잘못 바뀌어도 통과합니다. 가명처리 파이프라인에는 규칙 파일 형식 검사와 유출 검사를 추가했습니다. 유출 검사는 합성 데이터에 운영과 같은 코드로 규칙을 적용하고, 원본 값이나 삭제할 컬럼이 남으면 빌드를 멈춥니다. 규칙 폴더는 CODEOWNERS로 보안 담당자 승인이 있어야 머지됩니다.",
            "<b>Argo CD가 가져가는 배포</b>: Jenkins가 kubectl로 배포하려면 클러스터 API를 외부에 열고 Jenkins에 클러스터 권한을 줘야 합니다. 클러스터 안의 Argo CD가 3분마다 gitops 레포를 확인해 반영하도록 했습니다. 웹훅도 외부에서 들어오는 경로가 필요해 쓰지 않았습니다.",
            "<b>레포 분리와 커밋 SHA 태그</b>: 코드는 apps, 배포 설정은 gitops 레포로 나눴습니다. Jenkins는 검사를 통과한 main 커밋의 SHA를 이미지 태그로 붙이고, gitops에서는 태그만 수정합니다. 운영 중인 이미지가 어떤 커밋에서 나왔는지 태그로 바로 찾을 수 있고, 태그 커밋을 되돌리면 재빌드 없이 롤백됩니다.",
            "<b>단계별 Secret 분리</b>: 원본 DB 계정과 AWS 키가 한 단계에 함께 있으면, 그 단계 하나로 원본을 읽어 외부로 보낼 수 있습니다. 원본을 읽는 가명처리 단계와 AWS로 보내는 반출 단계에 서로 다른 Secret만 연결했습니다.",
            "<b>결과 조회 앱</b>: 사용자가 쿼리를 쓸 수 있으면 특정 개인을 찾는 조회도 가능합니다. 앱은 SQL 대신 회차, 분석 템플릿, 조건, 목적만 Lambda로 보내고, SQL은 Lambda가 등록된 템플릿으로만 만듭니다. 집계가 5건 미만인 칸은 Athena 쿼리 안에서 비공개로 바꿔 실제 값이 앱으로 넘어오지 않습니다.",
          ],
        },
      },
      {
        heading: { en: "Troubleshooting", ko: "트러블슈팅" },
        body: { en: "", ko: "" },
        list: {
          en: [
            "<b>A build stopped at the vulnerability scan.</b> The results app build failed at the Trivy step. The cause wasn't the app code but HIGH vulnerabilities in the base image's OS packages. Lowering the failure threshold would let real vulnerabilities through later, so I kept it and added a package upgrade step to the Dockerfile.",
            "<b>Deployed fine, but the workflow failed.</b> Argo CD showed the pseudonymization job as Healthy, but the workflow failed as soon as it ran. Argo CD checks deployment state, not run results. Without an explicit command, Argo Workflows looks up image metadata from the registry, and authentication failed because the registry was private. Giving the controller registry credentials would mean a lookup on every run, so I set the command explicitly for each step.",
          ],
          ko: [
            "<b>취약점 스캔에서 멈춘 빌드</b>: 결과 조회 앱 빌드가 Trivy 단계에서 중단됐습니다. 원인은 앱 코드가 아니라 베이스 이미지 OS 패키지의 HIGH 등급 취약점이었습니다. 실패 기준을 낮추면 이후의 실제 취약점도 통과하기 때문에, 기준은 유지하고 Dockerfile에 패키지 업그레이드 단계를 추가했습니다.",
            "<b>배포는 정상인데 실패한 워크플로</b>: Argo CD에서는 가명처리 작업이 Healthy로 표시됐지만, 워크플로는 실행되자마자 오류로 멈췄습니다. Argo CD는 배포 상태만 보고 실행 결과는 보지 않습니다. Argo Workflows는 실행 명령이 없으면 레지스트리에서 이미지 정보를 조회하는데, 저장소가 비공개라 인증에 실패한 것이 원인이었습니다. 컨트롤러에 레지스트리 인증을 주는 방법도 있지만 실행마다 조회가 필요해, 단계마다 실행 명령을 명시하는 쪽을 택했습니다.",
          ],
        },
      },
      {
        heading: { en: "Results", ko: "결과" },
        body: { en: "", ko: "" },
        list: {
          en: [
            "I created a failure case for each check and confirmed it blocks. For example, changing the age band from 10 years to 1 year would expose exact ages, and the build stopped at the Test step.",
            "A failed check on a PR blocks the merge. A failure on main stops the image push and the gitops update.",
            "The team showed in the demo that exports are blocked in three failure cases: an unregistered column, a corrupted CSV, and a locked Vault. No public port was opened on premises.",
          ],
          ko: [
            "검사 단계마다 실패 조건을 만들어 실제로 차단되는지 확인했습니다. 예를 들어 연령 구간을 10세에서 1세로 바꾸면 나이가 그대로 드러나는데, 이 변경은 Test 단계에서 빌드가 멈췄습니다.",
            "PR에서 검사가 실패하면 머지가 막히고, main에서 실패하면 이미지 push와 gitops 갱신이 실행되지 않습니다.",
            "팀은 정상 반출과 함께 미등록 컬럼, CSV 오류 삽입, Vault 잠금의 3가지 실패 상황에서 반출이 차단되는 것을 시연으로 확인했습니다. 온프레미스의 공인 포트는 하나도 열지 않았습니다.",
          ],
        },
      },
      {
        heading: { en: "Limits and next steps", ko: "한계와 개선" },
        body: { en: "", ko: "" },
        list: {
          en: [
            "<b>External image registry.</b> Harbor needs a database and Redis, so inside the cluster it would compete with pseudonymization jobs for node resources. I chose GHCR for its low operating cost; images hold only app code, so they don't affect raw data export. The cluster does need an outbound connection, so a closed network would need an internal registry.",
            "<b>Long-lived keys.</b> Vault was applied first to the HMAC key used for pseudonymization. CI and app AWS keys stay long-lived, but the CI key is injected only in the main deploy step and the app key has only analysis request permissions. The next step is short-lived credentials such as GitHub App tokens and Vault dynamic credentials.",
            "<b>Single Argo CD install.</b> Node resources were short, so Argo CD runs as one basic install rather than a high-availability setup. If it stops, deployed apps and workflows keep running; only new deployments stop.",
            "<b>Lambda deployed by hand.</b> Lambda wasn't included in CI/CD and was uploaded from the console, so the repo and the deployed code can drift. Next time it goes through the same pipeline.",
          ],
          ko: [
            "<b>외부 이미지 저장소</b>: Harbor는 DB와 Redis가 함께 필요해서, 클러스터 안에 두면 가명처리 작업과 노드 자원을 나눠 써야 했습니다. 운영 부담이 적은 GHCR을 택했고, 이미지에는 앱 코드만 들어가 원본 반출과는 관계가 없습니다. 다만 클러스터에서 외부로 나가는 연결이 필요해, 폐쇄망 환경이라면 내부 저장소로 바꿔야 합니다.",
            "<b>장기 키</b>: Vault는 가명처리에 쓰는 HMAC 키에 먼저 적용했습니다. CI 키와 앱의 AWS 키는 장기 키로 두되, CI 키는 main 배포 단계에만 주입하고 앱 키는 분석 요청 권한만 주었습니다. 다음 단계는 GitHub App 토큰과 Vault 동적 자격 증명 같은 단기 자격 증명으로 바꾸는 것입니다.",
            "<b>Argo CD 단일 설치</b>: 노드 자원이 부족해 고가용성 구성 대신 기본 설치 하나로 두었습니다. Argo CD가 멈춰도 이미 배포된 앱과 워크플로는 동작하고, 새 배포만 멈춥니다.",
            "<b>Lambda 수동 배포</b>: Lambda는 CI/CD 범위에 넣지 못하고 콘솔에서 올렸습니다. 레포의 코드와 실제 배포본이 달라질 수 있어, 다음에는 같은 파이프라인으로 배포하겠습니다.",
          ],
        },
      },
    ],
    tags: ["Jenkins", "Argo CD", "GHCR", "Trivy", "k3s", "Argo Workflows", "Lambda", "Athena"],
    stack: [],
    tint: "#dd344c",
    flow: ["mysql", { icon: "argocd", label: "Argo Workflows" }, "s3", "macie", "athena"],
    diagram: null,
    figure: "assets/diagrams/hybrid-privacy.jpg",
    links: { github: "https://github.com/KT-Coconut-Cloud" },
  },
  {
    id: "hackathon-monitoring",
    label: { en: "Hackathon", ko: "해커톤" },
    type: "side",
    topics: ["availability", "monitoring"],
    year: "2026",
    thumb: "assets/icons/stack/grafana-mark.svg",
    title: {
      en: "NAT Redundancy and Monitoring for a Hybrid Setup",
      ko: "하이브리드 인프라 NAT 이중화와 모니터링",
    },
    summary: { en: "In a hackathon, our team took another team's project as a client and solved the improvements they had left, in three days. I brought monitoring that was split between AWS and on premises into one place.", ko: "해커톤에서 다른 팀의 프로젝트를 고객사로 맡아, 그 팀이 남긴 개선 과제를 3일 동안 해결했습니다. 저는 AWS와 온프레미스에 나뉘어 있던 모니터링을 하나로 합치는 일을 맡았습니다." },
    meta: {
      period: "2026.11.02 – 11.04",
      team: { en: "Hackathon team (6)", ko: "해커톤 팀 (6명)" },
      role: { en: "Monitoring", ko: "모니터링" },
    },
    points: {
      en: [
        "Metric sources from 2 to 1",
        "Email alert when 5xx passes 5%",
        "NAT failover in about 0.3 s (team)",
        "NAT redundancy for 4.75 USD more a month (team)",
      ],
      ko: [
        "지표 수집처 2곳 → 1곳",
        "5xx 5% 초과 시 메일 알림",
        "NAT 장애 시 약 0.3초 내 전환 (팀)",
        "NAT 이중화 추가 비용 월 4.75달러 (팀)",
      ],
    },
    sections: [
      {
        heading: { en: "Background and goal", ko: "배경과 목표" },
        body: { en: "In this hackathon, each team treated problems another team had left in its first project as a client's requirements. We chose team 6, whose service gets a traffic spike at application deadlines. Their list of next fixes, a single NAT and split monitoring, overlapped with what we had done: we had placed one NAT instance per Availability Zone to save cost and had monitored recovery while injecting failures. Their service ran on AWS and on premises, connected with WireGuard. App servers in both Availability Zones shared one NAT, so if it stopped, neither zone could reach the internet and new servers couldn't pull images exactly when they were needed. AWS metrics went to CloudWatch and on-premises metrics to Prometheus, so a failure meant switching between two screens. Our first proposal also included database redundancy, but after a meeting with their team we narrowed the scope to NAT redundancy and monitoring. Their monthly budget was 30 USD and they were already spending 49.52 USD, so added cost had to stay minimal. With three days, we reproduced only the network section to be improved.", ko: "다른 팀이 기본 프로젝트에서 남긴 문제를 고객사의 요구사항으로 보고 해결하는 해커톤이었습니다. 저희 팀은 접수 마감 때 트래픽이 몰리는 서비스를 만든 6조를 고객사로 골랐습니다. 6조가 다음에 고칠 점으로 꼽은 NAT 단일 장애점과 나뉜 모니터링이 저희가 해 본 일과 겹쳤기 때문입니다. 저희는 기본 프로젝트에서 비용을 줄이려고 NAT Instance를 가용 영역마다 1대씩 두었고, 장애를 주입하며 복구 과정을 모니터링해 본 경험이 있었습니다.\n\n6조의 서비스는 AWS와 온프레미스에 나뉘어 있었고, 두 환경은 WireGuard로 연결되어 있었습니다. 두 가용 영역의 앱 서버가 NAT 1대를 함께 써서, 이 NAT가 멈추면 마감 때 늘린 서버도 이미지를 받지 못합니다. 지표는 AWS가 CloudWatch, 온프레미스가 Prometheus에 쌓여 장애가 나면 두 곳을 번갈아 봐야 했습니다.\n\n처음 개선안에는 DB 이중화도 있었지만, 6조 담당자와 미팅한 뒤 범위를 NAT 이중화와 모니터링 통합으로 줄였습니다. 6조의 월 예산은 30달러였는데 이미 49.52달러를 쓰고 있어 추가 비용은 최소로 잡았습니다. 기간이 3일이어서 개선할 네트워크 구간만 재현했습니다." },
      },
      {
        heading: { en: "Architecture", ko: "아키텍처" },
        body: { en: "We kept the ALB failover and the on-premises setup and changed only the NAT and monitoring parts. Each Availability Zone gets its own NAT with its own route table. Monitoring runs Prometheus and Grafana on one EC2 instance and pulls on-premises metrics through the WireGuard tunnel.", ko: "ALB 전환 방식과 온프레미스 구성은 그대로 두고, NAT와 모니터링 구간만 바꿨습니다. NAT는 가용 영역마다 1대씩 두고 라우팅 테이블을 가용 영역별로 나눴습니다. 모니터링은 EC2 1대에 Prometheus와 Grafana를 두고, 온프레미스 지표는 WireGuard 터널로 가져옵니다." },
        figure: "assets/diagrams/hackathon-architecture.png",
      },
      {
        heading: { en: "What I did", ko: "내가 한 일" },
        body: { en: "", ko: "" },
        list: {
          en: [
            "<b>One collector.</b> I also looked at merging into CloudWatch and at managed Grafana. CloudWatch would need an agent on every on-premises server and a charge per custom metric, and managed Grafana still needed a server for Prometheus and Kiali. Team 6 already ran Prometheus on premises, so I extended it to collect AWS metrics too instead of adding a new tool.",
            "<b>Finding where a failure starts.</b> Existing metrics showed only totals such as request count, so a rise in errors didn't show which service it came from. I added Istio: its sidecars collect requests, error rate, and latency between services without changing app code, and Kiali draws the service graph and marks the failing service in red. I accepted the extra node resources the sidecars use.",
            "<b>Dashboards.</b> Grafana has a service dashboard and a server dashboard. Since both read the same Prometheus, you can compare CPU and memory at the moment errors rose and tell first whether the cause is the app or server resources. For service problems, a button at the top opens Kiali.",
            "<b>Moving alerts.</b> With alerts in CloudWatch, you had to open another screen after getting one, so I moved the rules to Grafana. An alert fires when 5xx responses pass 5% over one minute. Delivery reuses team 6's Lambda and SNS through API Gateway to keep new parts to a minimum.",
          ],
          ko: [
            "<b>지표 수집 통합</b>: CloudWatch로 합치는 방법과 관리형 Grafana도 검토했습니다. CloudWatch로 합치면 온프레미스 서버마다 에이전트를 깔아야 하고 커스텀 지표 수만큼 요금이 붙습니다. 관리형 Grafana를 써도 Prometheus와 Kiali를 돌릴 서버는 따로 필요했습니다. 6조가 온프레미스에서 이미 Prometheus를 쓰고 있어서, 새 도구를 들이지 않고 쓰던 Prometheus가 AWS 지표까지 가져오도록 넓혔습니다.",
            "<b>장애 위치 파악</b>: 기존 지표로는 요청 수 같은 총량만 보여, 에러가 늘어도 어느 서비스에서 시작됐는지 알 수 없었습니다. Istio 사이드카는 앱 코드를 고치지 않고 서비스 사이의 요청량, 에러율, 응답 시간을 수집합니다. Kiali는 이 지표로 서비스 호출 관계를 그리고, 문제가 생긴 서비스를 빨간색으로 보여 줍니다. Pod마다 사이드카가 붙어 노드 자원을 더 쓰는 점은 감수했습니다.",
            "<b>대시보드 구성</b>: Grafana에 서비스 지표 대시보드와 서버 지표 대시보드를 두었습니다. 두 지표가 같은 Prometheus에 있어서, 에러가 늘어난 시각의 CPU와 메모리를 바로 비교해 원인이 애플리케이션인지 서버 자원인지 먼저 가릅니다. 서비스 쪽 문제로 보이면 대시보드 위의 버튼으로 Kiali에 넘어가 문제가 된 서비스를 찾습니다.",
            "<b>알림 이전</b>: 알림이 CloudWatch에 따로 있으면 알림을 받고 나서 다른 화면을 열어야 합니다. 그래서 알림 규칙을 Grafana로 옮겼습니다. 1분 동안 5xx 응답이 5%를 넘으면 알림이 울립니다. 전달은 6조가 쓰던 Lambda와 SNS를 API Gateway로 연결해 새로 만드는 부분을 줄였습니다.",
          ],
        },
        figure: "assets/diagrams/hackathon-dashboard.png",
      },
      {
        heading: { en: "Troubleshooting", ko: "트러블슈팅" },
        body: { en: "To be added.", ko: "추가 예정입니다." },
      },
      {
        heading: { en: "Results", ko: "결과" },
        body: { en: "", ko: "" },
        list: {
          en: [
            "I injected HTTP 500 errors from the load test console. The 5xx rate peaked at about 15.5%, the alert moved from Pending to Firing as it passed 5%, and the email arrived.",
            "Metrics are now collected in one place, Prometheus, instead of CloudWatch and Prometheus.",
            "On the team's NAT side, stopping one NAT switched routes to the other in about 0.3 seconds. Two NAT Gateways would cost over 86 USD a month in hourly charges alone; one more NAT instance cost 4.75 USD a month.",
          ],
          ko: [
            "부하 테스트 콘솔에서 HTTP 500 에러를 주입했습니다. 5xx 비율이 최고 약 15.5%까지 올랐고, 5%를 넘는 순간 알림이 Pending에서 Firing으로 바뀐 뒤 담당자 메일로 도착했습니다.",
            "지표를 모으는 곳은 CloudWatch와 Prometheus 두 곳에서 Prometheus 한 곳이 되었습니다.",
            "팀이 맡은 NAT 쪽은 NAT 1대를 멈췄을 때 약 0.3초 안에 반대편 NAT로 경로가 바뀌었습니다. NAT Gateway 2대로 이중화하면 시간 요금만 월 86달러가 넘지만, NAT Instance 1대를 더해 월 4.75달러로 해결했습니다.",
          ],
        },
        figure: "assets/diagrams/hackathon-alert.png",
      },
      {
        heading: { en: "Limits and next steps", ko: "한계와 개선" },
        body: { en: "", ko: "" },
        list: {
          en: [
            "<b>Over budget.</b> The estimated monthly cost after the changes is about 92 USD, three times the 30 USD budget. Most of the increase is the monitoring EC2 instance (t3.medium, 38 USD a month), which I judged necessary to run Prometheus, Grafana, and Kiali on one server. Next time I would check actual usage first and see whether a smaller server works with a longer scrape interval and shorter retention.",
            "<b>One monitoring server.</b> If it stops, collection and alerts stop together. Given three days and the budget, we kept one and added an AMI backup and rebuild procedure to the operations plan. An Auto Scaling group with a minimum of 1 would bring it back automatically, with a check from outside that notices when it stops.",
            "<b>Only part of the environment reproduced.</b> We reproduced only the network section to be improved. In the real environment, more metrics may mean resizing the server and adjusting alert thresholds.",
            "<b>No logs.</b> The requirement was metrics, so logs and traces were out of scope. The setup shows which service has a problem but not why. Adding Loki would put logs in the same Grafana.",
          ],
          ko: [
            "<b>예산 초과</b>: 개선 후 월 예상 비용은 약 92달러로 예산 30달러의 세 배입니다. 늘어난 비용 대부분은 모니터링 EC2(t3.medium, 월 38달러)입니다. Prometheus, Grafana, Kiali를 한 서버에 올리려면 이 정도 사양이 필요하다고 봤습니다. 다시 한다면 실제 사용량을 보고, 수집 주기와 보관 기간을 조정해 더 작은 서버로 버틸 수 있는지 먼저 확인하겠습니다.",
            "<b>모니터링 서버 1대</b>: 이 서버가 멈추면 수집과 알림이 함께 멈춥니다. 3일 일정과 예산 때문에 1대로 두었고, 운영 방안에 AMI 백업과 재구축 절차를 넣었습니다. 개선한다면 최소 1대인 Auto Scaling 그룹으로 묶고, 모니터링 서버가 멈춘 것을 바깥에서 알아챌 장치를 두겠습니다.",
            "<b>일부 구간만 재현</b>: 6조 환경 중 개선할 네트워크 구간만 재현했습니다. 실제 환경에서는 지표 양이 더 많아 서버 사양과 알림 기준을 다시 맞춰야 할 수 있습니다.",
            "<b>로그 미포함</b>: 요구사항이 지표 통합이어서 로그와 트레이스는 범위에서 뺐습니다. 지금 구성으로는 어느 서비스가 문제인지는 알 수 있어도, 왜 그런지는 로그를 따로 봐야 합니다. 다음 단계로 Loki를 더해 같은 Grafana에서 로그까지 보게 하겠습니다.",
          ],
        },
      },
    ],
    tags: ["Prometheus", "Grafana", "Istio", "Kiali", "NAT Instance"],
    stack: ["Prometheus", "Grafana", "Lambda", "SNS"],
    tint: "#e6522c",
    flow: [{ icon: "prometheus", label: "Prometheus" }, { icon: "grafana", label: "Grafana" }, { icon: "lambda", label: "Alert" }],
    diagram: null,
    figure: null,
    links: { reference: { label: { en: "Demo video", ko: "시연 영상" }, url: "https://youtu.be/CXpMm-mIyaY" } },
  },
  {
    id: "this-site",
    type: "side",
    topics: ["serverless", "automation"],
    year: "2026",
    thumb: "assets/thumbs/cloud-resume.svg",
    thumbFill: true,
    title: { en: "Cloud Resume Challenge", ko: "클라우드 포트폴리오 챌린지" },
    summary: {
      en: "Built this portfolio site on AWS, from static hosting to automated deployment.",
      ko: "이 포트폴리오 사이트를 AWS에 구축한 챌린지로, 정적 호스팅부터 배포 자동화까지 마쳤습니다.",
    },
    meta: {
      period: "2026.10 –",
      team: { en: "Personal", ko: "개인" },
    },
    tags: ["S3", "CloudFront", "Route 53", "Lambda", "API Gateway", "DynamoDB", "Terraform", "GitHub Actions"],
    stack: ["S3", "CloudFront", "Route 53"],
    tint: "#8c4fff",
    flow: ["route53", "cloudfront", "s3"],
    diagram: null,
    links: {
      github: "https://github.com/heeyeon-yang/portfolio",
      reference: { label: "Cloud Resume Challenge", url: "https://cloudresumechallenge.dev/" },
    },
    // intro: true renders first, above the metrics panel (page and modal).
    sections: [
      {
        intro: true,
        heading: { en: "The challenge", ko: "챌린지 소개" },
        body: {
          en: "The Cloud Resume Challenge, created by Forrest Brazeal, is a hands-on project that puts a resume website on AWS and works through hosting, DNS, a serverless API, infrastructure as code, and CI/CD. I built this site by completing it.",
          ko: "Cloud Resume Challenge는 Forrest Brazeal이 공개한 클라우드 실습 과제로, 이력서 웹사이트를 AWS에 올리면서 호스팅, DNS, 서버리스 API, 코드형 인프라, CI/CD를 단계별로 다룹니다. 이 사이트는 그 과제를 끝까지 진행해 만들었습니다.",
        },
      },
      {
        heading: { en: "Hosting and domain", ko: "사이트 구성" },
        body: {
          en: "The site is plain HTML, CSS, and JavaScript. The files sit in an S3 bucket that blocks all public access and are served only through CloudFront. The domain is managed in Route 53 and points to CloudFront, with an ACM certificate for HTTPS.",
          ko: "사이트는 HTML, CSS, JavaScript로 만들었습니다. 파일은 퍼블릭 접근을 막은 S3 버킷에 두고 CloudFront를 통해서만 제공하며, 도메인은 Route 53에서 CloudFront로 연결하고 HTTPS는 ACM 인증서로 처리했습니다.",
        },
      },
      {
        heading: { en: "Visits and resume downloads", ko: "방문 수와 이력서 다운로드" },
        body: {
          en: "A small API on API Gateway and Lambda records visits and resume downloads in DynamoDB. The resume PDF is kept in a separate private bucket. The download button gets a presigned URL that expires after five minutes, so the file has no fixed public link.",
          ko: "방문 수와 이력서 다운로드 수는 API Gateway와 Lambda로 만든 API가 DynamoDB에 기록합니다. 이력서 PDF는 별도의 비공개 S3 버킷에 두고, 다운로드 버튼을 누르면 5분 동안만 유효한 presigned URL을 발급해 고정된 공개 링크가 없도록 했습니다.",
        },
      },
      {
        heading: { en: "Infrastructure and deployment", ko: "인프라와 배포" },
        body: {
          en: "Resources first built in the console were moved into Terraform with import blocks. GitHub Actions deploys on every push to main: site changes are synced to S3 and the CloudFront cache is invalidated, and backend changes run unit tests, then terraform apply, then smoke tests against the live API. AWS credentials come from GitHub OIDC, so no access keys are stored.",
          ko: "콘솔에서 만든 리소스는 Terraform import로 옮겨 코드로 관리합니다. 배포는 GitHub Actions로 자동화해서 main에 푸시하면 프론트엔드는 S3 동기화와 CloudFront 캐시 무효화가 진행되고, 백엔드는 단위 테스트를 통과해야 terraform apply가 실행된 뒤 스모크 테스트로 API를 확인합니다. AWS 자격 증명은 GitHub OIDC로 받아 저장소에 액세스 키를 두지 않았습니다.",
        },
      },
    ],
  },
];

// The "How I built" modal shows the project with this id.
const HOW_I_BUILT_ID = "this-site";
