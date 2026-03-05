import Image from "next/image"
import Link from "next/link"

import { Building2, ChartArea, ChartNoAxesCombined } from "lucide-react"

export const SectionServices = () => {
	return (
		<>
			<section className="items-center bg-[#1b1310] py-12">
				<div className="container max-w-7xl text-center">
					<div className="flex sm:flex-row flex-col items-start justify-start w-full gap-10">
						<div className="sm:w-1/2 w-full">
							<h2 className="text-3xl uppercase text-[#d6ae5b] font-medium text-start">
								Dịch vụ
							</h2>
							<div className="inline-flex items-center justify-center border border-[#d6ae5b] rounded-lg text-center px-3 py-8 w-full gap-6 mt-6">
								<div className="text-center">
									<Building2 size={40} className="text-[#d6ae5b] m-auto" />
								</div>
								<p className="text-lg text-start font-medium uppercase text-gray-300 mt-2">
									Hỗ trợ <br /> khởi nghiệp
								</p>
							</div>

							<div className="inline-flex items-center justify-center border border-[#d6ae5b] rounded-lg text-center px-3 py-8 w-full gap-6 mt-6">
								<div className="text-center">
									<ChartArea size={40} className="text-[#d6ae5b] m-auto" />
								</div>
								<p className="text-lg text-start font-medium uppercase text-gray-300 mt-2">
									Kinh doanh <br /> online
								</p>
							</div>

							<div className="inline-flex items-center justify-center border border-[#d6ae5b] rounded-lg text-center px-3 py-8 w-full gap-6 mt-6">
								<div className="text-center">
									<ChartNoAxesCombined
										size={40}
										className="text-[#d6ae5b] m-auto"
									/>
								</div>
								<p className="text-lg text-start font-medium uppercase text-gray-300 mt-2">
									Tư vấn gỡ nỡ & <br /> Quản lý tài chính
								</p>
							</div>
						</div>
						<div className="sm:w-1/2 w-full">
							<div className="">
								<h2 className="text-3xl uppercase text-[#d6ae5b] font-medium text-start">
									Công thức Baccarat
								</h2>
								<div className="mt-6">
									<Image
										title="BOSS KIỀU TRINH"
										alt="BOSS KIỀU TRINH"
										className="w-full h-full object-cover rounded-2xl shadow-2xl"
										src="./images/anh-111.jpg"
										width={100}
										height={100}
									/>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
		</>
	)
}
