import React, {useEffect, useState} from "react";
import {X, ExternalLink, Github, ChevronLeft, ChevronRight, Star} from "lucide-react";

export interface Project {
	id: number;
	Img: string;
	Title: string;
	Description: string;
	Link?: string;
	Images?: string[];
	Technologies?: string[];
	Features?: string[];
	Github?: string;
}

interface ProjectModalProps {
	project: Project | null;
	isOpen: boolean;
	onClose: () => void;
}

const ProjectModal: React.FC<ProjectModalProps> = ({project, isOpen, onClose}) => {
	const [current, setCurrent] = useState(0);
	const images = project?.Images?.length ? project.Images : project ? [project.Img] : [];

	const prev = () => setCurrent((i) => (i - 1 + images.length) % images.length);
	const next = () => setCurrent((i) => (i + 1) % images.length);

	useEffect(() => {
		setCurrent(0);
	}, [project]);

	useEffect(() => {
		if (!isOpen) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") onClose();
			if (e.key === "ArrowLeft") prev();
			if (e.key === "ArrowRight") next();
		};
		document.addEventListener("keydown", onKey);
		document.body.style.overflow = "hidden";
		return () => {
			document.removeEventListener("keydown", onKey);
			document.body.style.overflow = "";
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [isOpen, images.length, onClose]);

	if (!isOpen || !project) return null;

	return (
		<div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6">
			<div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

			<div
				role="dialog"
				aria-modal="true"
				aria-label={project.Title}
				className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#0a0820] shadow-2xl shadow-purple-500/10"
			>
				{/* Cabeçalho */}
				<div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/10 bg-[#0a0820]/95 px-5 py-4 backdrop-blur-sm sm:px-6">
					<h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#6366f1] to-[#a855f7] sm:text-2xl">
						{project.Title}
					</h2>
					<button
						onClick={onClose}
						aria-label="Fechar"
						className="rounded-full p-2 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
					>
						<X size={22} />
					</button>
				</div>

				<div className="space-y-6 p-5 sm:p-6">
					{/* Galeria */}
					<div className="space-y-3">
						<div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black/40">
							<img
								src={images[current]}
								alt={`${project.Title} - imagem ${current + 1}`}
								className="h-full w-full object-contain"
							/>
							{images.length > 1 && (
								<>
									<button
										onClick={prev}
										aria-label="Imagem anterior"
										className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition-colors hover:bg-purple-600"
									>
										<ChevronLeft size={20} />
									</button>
									<button
										onClick={next}
										aria-label="Próxima imagem"
										className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-black/60 p-2 text-white transition-colors hover:bg-purple-600"
									>
										<ChevronRight size={20} />
									</button>
									<span className="absolute bottom-3 right-3 rounded-full bg-black/60 px-3 py-1 text-xs text-slate-200">
										{current + 1} / {images.length}
									</span>
								</>
							)}
						</div>

						{images.length > 1 && (
							<div className="flex gap-2 overflow-x-auto pb-1">
								{images.map((img, i) => (
									<button
										key={img}
										onClick={() => setCurrent(i)}
										aria-label={`Ver imagem ${i + 1}`}
										className={`h-16 w-28 flex-shrink-0 overflow-hidden rounded-lg border-2 bg-black/40 transition-all ${
											i === current
												? "border-purple-500"
												: "border-transparent opacity-60 hover:opacity-100"
										}`}
									>
										<img src={img} alt="" className="h-full w-full object-cover object-top" />
									</button>
								))}
							</div>
						)}
					</div>

					{/* Informações */}
					<div className="grid gap-6 md:grid-cols-3">
						<div className="space-y-6 md:col-span-2">
							<div>
								<h3 className="mb-2 text-lg font-semibold text-white">Sobre o projeto</h3>
								<p className="leading-relaxed text-slate-300">{project.Description}</p>
							</div>

							{project.Features?.length ? (
								<div>
									<h3 className="mb-2 text-lg font-semibold text-white">
										Principais funcionalidades
									</h3>
									<ul className="space-y-2">
										{project.Features.map((f) => (
											<li key={f} className="flex items-start gap-2 text-slate-300">
												<Star size={16} className="mt-1 flex-shrink-0 text-purple-400" />
												<span>{f}</span>
											</li>
										))}
									</ul>
								</div>
							) : null}
						</div>

						<div className="space-y-6">
							{project.Technologies?.length ? (
								<div>
									<h3 className="mb-3 text-lg font-semibold text-white">Tecnologias</h3>
									<div className="flex flex-wrap gap-2">
										{project.Technologies.map((t) => (
											<span
												key={t}
												className="rounded-full border border-purple-500/30 bg-purple-500/10 px-3 py-1 text-xs text-purple-200"
											>
												{t}
											</span>
										))}
									</div>
								</div>
							) : null}

							<div className="space-y-3">
								{project.Link && (
									<a
										href={project.Link}
										target="_blank"
										rel="noopener noreferrer"
										className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#6366f1] to-[#a855f7] px-4 py-3 text-sm font-medium text-white transition-opacity hover:opacity-90"
									>
										<ExternalLink size={18} />
										Ver no ar
									</a>
								)}
								{project.Github && (
									<a
										href={project.Github}
										target="_blank"
										rel="noopener noreferrer"
										className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-200 transition-colors hover:bg-white/10"
									>
										<Github size={18} />
										Ver código
									</a>
								)}
							</div>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default ProjectModal;
