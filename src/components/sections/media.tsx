"use client"

export const SectionMedia = () => {
	return (
		<>
			<section className="px-4 py-12 sm:px-6 lg:px-8 bg-[#1b1310]">
				<div className="container max-w-7xl">
					<div className="mx-auto">
						<div className="mb-12 text-center">
							<h2 className="text-3xl font-extrabold text-white sm:text-3xl uppercase">
								Thay đổi vận mệnh và chiến lược Baccarat
							</h2>
							{/* <p className="mx-auto mt-3 max-w-2xl text-xl text-white/80 sm:mt-4">
								Nhiều người đã thay đổi vận mệnh nhờ tư duy làm chủ, phía dưới
								là chia sẻ
							</p> */}
						</div>

						<div className="">
							<div className="relative w-full max-w-full overflow-hidden">
								<video
									width="100%"
									height="auto"
									controls
									autoPlay={false}
									className="w-full rounded-2xl  object-cover"
								>
									<source src={"videos/video02.mp4"} type="video/mp4" />
									Your browser does not support the video tag.
								</video>
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	)
}
