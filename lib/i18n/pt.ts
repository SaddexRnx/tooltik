/**
 * Portuguese (Brazil) UI strings. Type-checked against `en.ts`, so a missing
 * or extra translation key is a build error.
 */

import type { Dictionary } from "./en";

export const pt: Dictionary = {
  // header / chrome
  "meta.title": "ToolTik | Prepare vídeos para o TikTok, 100% no seu navegador",
  "meta.description":
    "Converta, limpe e verifique seu vídeo para o TikTok, totalmente no seu navegador. Sem uploads, sem servidores, sem rastreamento.",
  "brand.name": "ToolTik",
  "nav.theme": "Tema",
  "nav.theme.light": "Claro",
  "nav.theme.dark": "Escuro",
  "nav.theme.tint": "Escuro colorido",
  "nav.language": "Mudar idioma",
  "nav.devMode": "Detalhes para desenvolvedores",
  "nav.devMode.show": "Mostrar detalhes para desenvolvedores",
  "nav.devMode.hide": "Ocultar detalhes para desenvolvedores",

  "simple.videoSafe": "Os pixels do seu vídeo permanecem exatamente como estão.",
  "simple.checksDone": "Verificado automaticamente antes de você baixar.",

  // honesty banner
  "honesty.body":
    "O TikTok comprime todos os vídeos depois do envio. O ToolTik entrega um arquivo limpo e compatível, mas nenhuma ferramenta pode prometer como vai ficar.",

  // dropzone
  "drop.formats": "MP4, MOV, WebM ou MKV, até 4 GB",
  "drop.selectAria": "Selecione um arquivo de vídeo para preparar",

  // errors
  "error.retry": "Tentar outro arquivo",
  "error.not-video": "Este tipo de vídeo não é aceito. Escolha um arquivo MP4, MOV, WebM ou MKV.",
  "error.no-moov": "Não foi possível ler este vídeo. O arquivo pode estar danificado ou em um formato não suportado.",
  "error.no-mdat": "Este arquivo parece incompleto ou corrompido.",
  "error.no-video": "Nenhuma faixa de vídeo encontrada neste arquivo.",
  "error.unsupported-codec":
    "Este arquivo usa {codec}, que não é suportado aqui. Exporte-o como H.264/MP4 e tente novamente.",
  "error.unsupported-boxes": "Este tipo de vídeo não é aceito.",
  "error.fragmented":
    "Este vídeo foi salvo em um formato de streaming que não pode ser processado aqui. Converta-o primeiro para um arquivo MP4 normal e tente novamente.",
  "error.too-large": "Arquivos maiores que 4 GB ainda não são suportados.",
  "error.corrupt": "O arquivo parece estar corrompido ou truncado.",
  "error.timescale-indivisible":
    "A temporização de quadros deste arquivo não pode ser dividida exatamente, então este método não se aplica.",
  "error.already-has-edit-list":
    "Este arquivo já contém uma lista de edição, então este método não se aplica.",
  "error.unknown": "Algo deu errado. Seu arquivo original não foi modificado.",

  // file info
  "info.resolution": "Resolução",
  "info.fps": "Taxa de quadros",
  "info.duration": "Duração",
  "info.size": "Tamanho do arquivo",
  "info.videoCodec": "Codec de vídeo",
  "info.audioCodec": "Codec de áudio",
  "info.audioNone": "Sem áudio",
  "info.fastStart": "Layout de upload",
  "info.fastStart.yes": "Otimizado para upload",
  "info.fastStart.no": "Será otimizado",
  "info.alreadyPatched": "Este vídeo já foi processado. Processe seu arquivo original em vez disso.",
  "info.decoded": "Quadros decodificados",
  "info.decoded.unavailable": "Indisponível",
  "info.decoded.errors": "erros",
  "info.decodeMode.full": "Decodificação completa",
  "info.decodeMode.sampled": "Decodificação amostrada",
  "info.rotation": "Rotação",
  "info.crosscheck.agree": "Um parser independente concorda com nossa leitura deste arquivo",
  "info.crosscheck.conflict": "CONFLITO: os dois parsers discordam sobre este arquivo",
  "info.crosscheck.notrun": "Verificação com parser independente não disponível para este arquivo",

  // decoded-content analysis
  "quality.black": "Quadros pretos",
  "quality.duplicates": "Quadros duplicados",
  "quality.clipped": "Quadros totalmente brancos",
  "quality.sharpness": "Nitidez média",

  // conversion + default method
  "method.clean.name": "Cópia limpa",
  "method.clean.desc": "Move o índice para o início e remove datas, localização e etiquetas extras. Imagem e som são copiados como estão.",
  "method.experimental": "Os métodos experimentais reescrevem o tempo ou as tabelas de quadros. Há relatos de vídeos borrados, privados ou ocultos depois de usá-los. A cópia limpa é a opção segura.",
  "convert.body": "Ele usa {found}, que costuma falhar no envio ou na reprodução. O ToolTik pode convertê-lo para H.264 com som AAC neste dispositivo.",
  "convert.keepOpen": "Pode levar alguns minutos em vídeos longos. Mantenha esta página aberta.",
  "convert.action": "Converter meu vídeo",
  "convert.done": "Convertido para H.264 e AAC neste dispositivo.",
  "convert.shrink": "Este vídeo passa de 1080p ou 60 FPS. Uma versão em 1080p é enviada mais rápido e reproduz melhor.",
  "error.convert-failed": "A conversão não funcionou. Seu arquivo original não foi alterado.",
  "error.convert-unavailable": "Este navegador não consegue converter este vídeo. Tente o Chrome ou Edge mais recente, ou exporte como MP4 H.264.",

  // method chooser
  "method.title": "Método",
  "method.containerOnly": "Reescrita apenas do contêiner",
  "method.reencode": "Recodifica o conteúdo",
  "method.videoUntouched": "Vídeo intacto",
  "method.audioUntouched": "Áudio intacto",
  "method.reencodesVideo": "Vídeo recodificado",
  "method.reencodesAudio": "Áudio recodificado",
  "method.videoLabel": "Vídeo",
  "method.audioLabel": "Áudio",
  "method.evidence": "Evidência: resultado {outcome}, mecanismo {mechanism}",
  "flag.yes": "Sim",
  "flag.no": "Não",
  "flag.failed": "Falhou",

  // method eligibility + classification
  "method.eligible": "Elegível para este arquivo",
  "method.notEligible": "Não elegível para este arquivo",
  "method.cannotRun": "Este método não se aplica a este arquivo",
  "method.runAll": "Executar todos os métodos",
  "method.changesTiming": "Altera a temporização de quadros",
  "method.changesMetadata": "Altera os metadados",
  "method.reason.codec-not-avc": "Requer vídeo H.264/AVC",
  "method.reason.fps-unsupported": "Requer vídeo de 60 fps ou 120 fps",
  "method.reason.timescale-indivisible": "A temporização de quadros deste arquivo não pode ser dividida exatamente",
  "method.reason.already-has-edit-list": "Este arquivo já tem uma lista de edição",
  "method.reason.unsupported": "Não suportado para este arquivo",
  "method.reason.eligibility-error": "Não foi possível verificar este método para este arquivo",
  "method.reason.cancelled": "Interrompido antes de este método ser executado",
  "info.fragmentedNormalized":
    "A fonte foi gravada em fragmentos e foi normalizada para um MP4 regular antes da análise.",

  // method comparison
  "compare.title": "Comparação de métodos",
  "compare.desc":
    "Cada método foi executado independentemente a partir do seu arquivo original. Os resultados são apenas validação local.",
  "compare.running": "Executando métodos…",
  "compare.cancel": "Cancelar",
  "compare.stage.queued": "Na fila",
  "compare.stage.patching": "Preparando…",
  "compare.stage.structural": "Verificação de estrutura…",
  "compare.stage.payload": "Verificação de carga…",
  "compare.stage.audio": "Verificação de áudio…",
  "compare.stage.decoded": "Decodificação de quadros…",
  "compare.stage.done": "Concluído",
  "compare.status.passed": "Aprovado",
  "compare.status.failed": "Reprovado",
  "compare.status.unsupported": "Não elegível",
  "compare.status.skipped": "Ignorado",
  "compare.col.status": "Status",
  "compare.col.patch": "Tempo de correção",
  "compare.col.structural": "Estrutura",
  "compare.col.payload": "Carga",
  "compare.col.frames": "Quadros",
  "compare.col.audio": "Áudio",
  "compare.col.overall": "Geral",
  "compare.use": "Usar este resultado",
  "compare.selectHint": "Selecione um resultado para revisá-lo e baixá-lo.",
  "compare.noOutput": "Nenhum resultado para revisar",
  "result.timingWarning":
    "Este método altera a temporização declarada de quadros; players locais podem exibir o vídeo de forma diferente da fonte.",
  "result.localOnly": "Apenas validação local. Nenhum teste real foi feito no TikTok.",
  "action.exportReport": "Baixar relatório (JSON)",

  // quality report
  "report.title": "Verificação de qualidade",
  "report.chip.video": "Vídeo {value}",
  "report.chip.audio": "Áudio {value}",
  "report.finding.ok": "Nada a apontar",
  "report.finding.vfr": "Temporização de quadros irregular detectada",
  "report.finding.metadata": "Datas de gravação ou etiquetas extras encontradas; removidas ao preparar",
  "report.finding.bitrate-high": "Taxa de bits muito alta ({value}); o TikTok vai comprimi-la de qualquer forma",
  "report.finding.bitrate-low": "Taxa de bits baixa ({value}) para esta resolução",
  "report.finding.resolution": "Acima de 1080p; o TikTok vai reduzir",
  "report.finding.bitdepth": "{value} de cor; convertido para 8 bits no TikTok",
  "report.finding.audio-low": "A taxa de bits do áudio está baixa ({value})",
  "report.finding.gop": "Quadros-chave muito espaçados (a cada {value} quadros)",

  // prepare options
  "options.title": "Opções",
  "option.scrub": "Remover datas e etiquetas extras",
  "option.scrub.desc": "Datas de gravação e metadados dispersos são removidos do arquivo preparado.",
  "option.flatten": "Usar temporização constante",
  "option.flatten.desc": "Recomendado quando a temporização é irregular; mantém a reprodução estável após o upload.",

  // buttons
  "action.patch": "Preparar meu vídeo",
  "action.download": "Baixar meu vídeo",
  "action.downloadHint": "Salvo como {name}",
  "action.reset": "Começar de novo",
  "action.another": "Processar outro vídeo",

  // results
  "result.title": "Seu vídeo está pronto",
  "result.subtitle": "Uma cópia limpa, verificada e pronta para enviar.",
  "result.stats": "Resumo",
  "result.stat.input": "Tamanho original",
  "result.stat.output": "Tamanho processado",
  "result.stat.delta": "Diferença",
  "result.stat.duration": "Duração",
  "result.highlights": "O que você recebe",
  "result.highlight.ready": "Taxa de quadros original mantida",
  "result.highlight.quality": "Qualidade preservada, nada recodificado",
  "result.highlight.fast": "Otimizado para uploads mais rápidos",
  "result.highlight.private": "Processado apenas no seu dispositivo",
  "result.integrity.verified": "Arquivo de origem verificado",
  "result.integrity.failed": "Verificação falhou: o arquivo de origem mudou. Download desabilitado.",
  "result.integrity.unverified": "Não foi possível verificar o arquivo de origem. Download desabilitado.",
  "result.section.source": "Origem",
  "result.section.method": "Método",
  "result.section.validation": "Validação",
  "result.source.resolution": "Resolução",
  "result.source.duration": "Duração",
  "result.source.codec": "Codec de vídeo",
  "result.source.audio": "Áudio",
  "result.source.container": "Contêiner",
  "result.source.size": "Tamanho do arquivo",
  "result.gate.structural": "Estruturalmente válido",
  "result.gate.payload": "Conteúdo preservado",
  "result.gate.decoded": "Quadros decodificados verificados",
  "result.gate.audio": "Áudio preservado",
  "result.validation.total": "Verificado em {ms} ms",
  "result.status.verified": "VERIFICADO LOCALMENTE",
  "result.status.failed": "VALIDAÇÃO FALHOU",
  "result.tiktok.notTested":
    "Não testado no TikTok. As verificações locais não podem provar como qualquer plataforma processará este arquivo.",

  // footer
  "footer.privacy":
    "Privacidade: os vídeos são processados inteiramente no seu navegador. Não há servidores, uploads, análise nem cookies.",
  "footer.disclaimer": "Sem afiliação com TikTok ou ByteDance. Use por sua conta e risco.",
  "footer.noCopyright":
    "O ToolTik não modifica impressões digitais, hashes perceptuais nem nada relacionado à detecção de direitos autorais.",

  // states

  // Peek: the cat's own words and the main flow
  "peek.title": "Me dê um vídeo.",
  "peek.sub": "Você recebe uma cópia limpa que o TikTok consegue abrir. Ela nunca sai do seu aparelho.",
  "peek.choose": "Escolher um vídeo",
  "peek.drag": "Isso, pode soltar!",
  "peek.look": "Deixa eu ver.",
  "peek.found": "Este precisa ser mastigado.",
  "peek.capped": "A cópia convertida será em 1080p.",
  "peek.keep": "Deixar como está",
  "peek.big": "Este é dos grandes.",
  "peek.big.body": "Seu vídeo tem {size} a {fps} FPS. Deixe assim ou faça uma cópia em 1080p, que sobe mais rápido.",
  "peek.big.keep": "Manter o tamanho",
  "peek.big.shrink": "Fazer cópia em 1080p",
  "peek.work.convert": "Convertendo imagem e som",
  "peek.work.clean": "Fazendo uma cópia limpa",
  "peek.work.check": "Comparando com o seu vídeo",
  "peek.done": "Todo seu.",
  "peek.done.same": "A imagem e o som estão exatamente como eram.",
  "peek.done.converted": "Convertido para o TikTok: {size} a {fps} FPS.",
  "peek.saved": "Salvo",
  "peek.again": "Outro vídeo",
  "peek.error": "Este eu não consigo comer.",
  "peek.unsafe": "A cópia não passou nas verificações e não pode ser baixada. Seu arquivo original não mudou.",
  "peek.dev": "Pronto quando você quiser.",
  "peek.changed": "O que mudou",
  "peek.before": "Antes",
  "peek.after": "Depois",
  "peek.picture": "Imagem",
  "peek.sound": "Som",
  "peek.tags": "Datas e etiquetas",
  "peek.index": "Índice",
  "peek.same": "Sem alteração",
  "peek.now": "{from}, agora {to}",
  "peek.tags.removed": "Removidas",
  "peek.tags.none": "Nenhuma encontrada",
  "peek.index.moved": "Movido para o início",
  "peek.index.ok": "Já estava no início",
  "peek.checked": "Verificado",
  "peek.checks": "As {n} verificações passaram",
  "peek.upload": "Depois, envie assim",
  "peek.upload.1": "Abra tiktok.com em um computador.",
  "peek.upload.2": "Ative o envio em alta qualidade se a opção aparecer.",
  "peek.upload.3": "Não use música, texto, filtros nem cortes do próprio TikTok.",
};
